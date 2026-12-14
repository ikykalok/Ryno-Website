import { NextResponse } from "next/server";
import {
  APP_REPO_OWNER,
  APP_REPO_NAME,
  RELEASES_LATEST_URL,
} from "@/lib/site-config";
import {
  buildGithubHeaders,
  findBestApkAsset,
  formatBytesToMb,
  type GithubReleaseItem,
  type ReleaseAsset,
} from "@/lib/github-release";

export const revalidate = 60;

const GITHUB_LATEST_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases/latest`;
const GITHUB_RELEASES_API = `https://api.github.com/repos/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases?per_page=10`;

export interface LatestApkPayload {
  hasApk: boolean;
  version: string;
  tag: string;
  name: string;
  fileName: string | null;
  fileSize: string | null;
  body: string | null;
  publishedAt: string | null;
  releaseUrl: string;
  releasesUrl: string;
  htmlUrl: string;
  downloadUrl: string;
  apk: {
    name: string;
    size: number;
    formattedSize: string;
    downloadCount: number;
    downloadUrl: string;
  } | null;
  cached?: boolean;
  timestamp?: number;
}

let lastSuccessfulRelease: LatestApkPayload | null = null;

function emptyFallbackPayload(): LatestApkPayload {
  return {
    hasApk: false,
    version: "Latest",
    tag: "Latest",
    name: "Ryno Music",
    fileName: null,
    fileSize: null,
    body: null,
    publishedAt: null,
    releaseUrl: RELEASES_LATEST_URL,
    releasesUrl: RELEASES_LATEST_URL,
    htmlUrl: RELEASES_LATEST_URL,
    downloadUrl: RELEASES_LATEST_URL,
    apk: null,
    cached: false,
    timestamp: Date.now(),
  };
}

function buildPayloadFromRelease(
  release: GithubReleaseItem,
  apkAsset: ReleaseAsset | null
): LatestApkPayload {
  const version = release.tag_name || release.name || "Latest";
  const formattedSize = formatBytesToMb(apkAsset?.size) || "—";
  const downloadUrl =
    apkAsset?.browser_download_url || release.html_url || RELEASES_LATEST_URL;

  return {
    hasApk: Boolean(apkAsset?.browser_download_url),
    version,
    tag: version,
    name: release.name || `Ryno Music ${version}`,
    fileName: apkAsset?.name || null,
    fileSize: apkAsset ? formattedSize : null,
    body: release.body,
    publishedAt: release.published_at || null,
    releaseUrl: release.html_url || RELEASES_LATEST_URL,
    releasesUrl: RELEASES_LATEST_URL,
    htmlUrl: release.html_url || RELEASES_LATEST_URL,
    downloadUrl,
    apk: apkAsset
      ? {
          name: apkAsset.name || `Ryno.Music.${version}.apk`,
          size: apkAsset.size || 0,
          formattedSize,
          downloadCount: apkAsset.download_count || 0,
          downloadUrl: apkAsset.browser_download_url || downloadUrl,
        }
      : null,
    cached: false,
    timestamp: Date.now(),
  };
}

function respondWithCacheHeaders(payload: LatestApkPayload) {
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

export async function GET() {
  try {
    const headers = buildGithubHeaders();

    // 1. Try /releases/latest first
    const latestRes = await fetch(GITHUB_LATEST_API, {
      headers,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (latestRes.ok) {
      const latestRelease = (await latestRes.json()) as GithubReleaseItem;
      const latestApk = findBestApkAsset(
        latestRelease.assets || [],
        latestRelease.tag_name
      );
      if (latestApk) {
        const payload = buildPayloadFromRelease(latestRelease, latestApk);
        lastSuccessfulRelease = payload;
        return respondWithCacheHeaders(payload);
      }
    }

    // 2. Fallback to /releases list (handles 404, prereleases, or release without APK yet)
    const listRes = await fetch(GITHUB_RELEASES_API, {
      headers,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (!listRes.ok) {
      if (lastSuccessfulRelease) {
        return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
      }
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    const data = await listRes.json();
    if (!Array.isArray(data) || data.length === 0) {
      if (lastSuccessfulRelease) {
        return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
      }
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    const nonDraftReleases = (data as GithubReleaseItem[]).filter((r) => !r.draft);
    const stableReleases = nonDraftReleases.filter((r) => !r.prerelease);
    const candidates =
      stableReleases.length > 0 ? stableReleases : nonDraftReleases;

    if (candidates.length === 0) {
      return respondWithCacheHeaders(emptyFallbackPayload());
    }

    candidates.sort(
      (a, b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );

    for (const rel of candidates) {
      const apkAsset = findBestApkAsset(rel.assets || [], rel.tag_name);
      if (apkAsset) {
        const payload = buildPayloadFromRelease(rel, apkAsset);
        lastSuccessfulRelease = payload;
        return respondWithCacheHeaders(payload);
      }
    }

    // Release exists, no .apk asset attached yet
    const fallbackFromRelease = buildPayloadFromRelease(candidates[0], null);
    return respondWithCacheHeaders(fallbackFromRelease);
  } catch {
    if (lastSuccessfulRelease) {
      return respondWithCacheHeaders({ ...lastSuccessfulRelease, cached: true });
    }
    return respondWithCacheHeaders(emptyFallbackPayload());
  }
}
