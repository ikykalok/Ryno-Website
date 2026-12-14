import React from "react";

export interface LgNavbarElement extends HTMLElement {
  tone?: string;
  setCurrent: (index: number) => void;
  refresh: () => void;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "site-nav": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      "site-footer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      "lg-navbar": React.DetailedHTMLProps<
        React.HTMLAttributes<LgNavbarElement> & {
          tone?: "light" | "dark";
          ref?: React.Ref<LgNavbarElement>;
        },
        LgNavbarElement
      >;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "site-nav": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      "site-footer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      "lg-navbar": React.DetailedHTMLProps<
        React.HTMLAttributes<LgNavbarElement> & {
          tone?: "light" | "dark";
          ref?: React.Ref<LgNavbarElement>;
        },
        LgNavbarElement
      >;
    }
  }
}

export {};
