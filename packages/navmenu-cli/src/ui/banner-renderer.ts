import type { BannerConfig } from "../types.js";
import { printBanner } from "./banner.js";

/**
 * Renders the CLI banner. Override in consuming projects if needed.
 */
export interface BannerRenderer {
  print(
    banner?: BannerConfig | (() => void),
    bannerColor?: string,
  ): void;
}

export const defaultBannerRenderer: BannerRenderer = {
  print(banner, bannerColor): void {
    printBanner(banner, bannerColor);
  },
};
