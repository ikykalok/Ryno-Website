import {
  APP_REPO_OWNER,
  APP_REPO_NAME,
  LATEST_VERSION,
  RELEASES_LATEST_URL,
} from "@/lib/site-config";

const GITHUB_LATEST_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases/latest`;
const GITHUB_RELEASES_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases?per_page=10`;

export interface ReleaseAsset {
  id?: number;
  name?: string;
  size?: number;
  download_count?: number;
  browser_download_url?: string;
  content_type?: string;
}

export interface GithubReleaseItem {
  id?: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets?: ReleaseAsset[];
}

export interface ApkSummary {
  version: string;
  downloadUrl: string;
  fileName: string | null;
  fileSize: string | null;
  hasApk: boolean;
}

export function formatBytesToMb(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function findBestApkAsset(
  assets: ReleaseAsset[] | undefined,
  tagName: string
): ReleaseAsset | null {
  if (!Array.isArray(assets) || assets.length === 0) return null;

  const cleanVersion = (tagName || "").replace(/^[vV]\.?/, "").trim();
  const apkAssets = assets.filter(
    (a) =>
      typeof a.name === "string" &&
      a.name.toLowerCase().endsWith(".apk") &&
      typeof a.browser_download_url === "string" &&
      a.browser_download_url.length > 0
  );

  if (apkAssets.length === 0) return null;

  if (cleanVersion) {
    const escVer = cleanVersion.replace(/\./g, "\\.");
    const exactPatterns = [
      new RegExp(`^ryno\\s*music\\s*v\\.?${escVer}\\.apk$`, "i"),
      new RegExp(`^ryno[._-]music[._-]v\\.?${escVer}\\.apk$`, "i"),
    ];
    for (const pattern of exactPatterns) {
      const matched = apkAssets.find((a) => a.name && pattern.test(a.name));
      if (matched) return matched;
    }

    const brandedVersionMatch = apkAssets.find(
      (a) =>
        a.name &&
        a.name.toLowerCase().includes("ryno") &&
        a.name.includes(cleanVersion)
    );
    if (brandedVersionMatch) return brandedVersionMatch;
  }

  // Prefer Ryno.Music*.apk or universal / arm64-v8a builds
  const rynoUniversal = apkAssets.find(
    (a) =>
      a.name &&
      /ryno[._\s-]*music/i.test(a.name) &&
      (/universal/i.test(a.name) || !/(armeabi|x86|arm64)/i.test(a.name))
  );
  if (rynoUniversal) return rynoUniversal;

  const rynoArm64 = apkAssets.find(
    (a) => a.name && /ryno/i.test(a.name) && /arm64/i.test(a.name)
  );
  if (rynoArm64) return rynoArm64;

  const rynoApk = apkAssets.find(
    (a) => a.name && a.name.toLowerCase().includes("ryno")
  );
  if (rynoApk) return rynoApk;

  const arm64Apk = apkAssets.find(
    (a) => a.name && /universal|arm64/i.test(a.name)
  );
  if (arm64Apk) return arm64Apk;

  return apkAssets[0];
}

export function buildGithubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Ryno-Music-Web/2.0",
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_RELEASE_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Resolves the latest Ryno Music APK release from ikykalok/Ryno-App for SSR/ISR.
 * Handles 404 (no releases yet) and network/offline errors cleanly without throwing.
 */
export async function getLatestApkSummary(): Promise<ApkSummary> {
  const fallback: ApkSummary = {
    version: LATEST_VERSION,
    downloadUrl: RELEASES_LATEST_URL,
    fileName: null,
    fileSize: null,
    hasApk: false,
  };

  try {
    const headers = buildGithubHeaders();

    const latestRes = await fetch(GITHUB_LATEST_API, {
      headers,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });

    if (latestRes.ok) {
      const release = (await latestRes.json()) as GithubReleaseItem;
      const asset = findBestApkAsset(release.assets, release.tag_name);
      if (asset?.browser_download_url) {
        return {
          version: release.tag_name || release.name || LATEST_VERSION,
          downloadUrl: asset.browser_download_url,
          fileName: asset.name || null,
          fileSize: formatBytesToMb(asset.size),
          hasApk: true,
        };
      }
    }

    const listRes = await fetch(GITHUB_RELEASES_API, {
      headers,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });

    if (!listRes.ok) return fallback;

    const list = (await listRes.json()) as GithubReleaseItem[];
    if (!Array.isArray(list) || list.length === 0) return fallback;

    const nonDraft = list.filter((r) => !r.draft);
    const stable = nonDraft.filter((r) => !r.prerelease);
    const candidates = stable.length > 0 ? stable : nonDraft;

    candidates.sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );

    for (const rel of candidates) {
      const asset = findBestApkAsset(rel.assets, rel.tag_name);
      if (asset?.browser_download_url) {
        return {
          version: rel.tag_name || rel.name || LATEST_VERSION,
          downloadUrl: asset.browser_download_url,
          fileName: asset.name || null,
          fileSize: formatBytesToMb(asset.size),
          hasApk: true,
        };
      }
    }

    return fallback;
  } catch {
    return fallback;
  }
}
