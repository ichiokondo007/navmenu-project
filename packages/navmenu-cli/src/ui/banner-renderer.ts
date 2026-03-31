import type { BannerConfig } from "../types.js";
import { defaultColorPalette, type ColorPalette } from "./color.js";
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

export function createDefaultBannerRenderer(
  colorPalette: ColorPalette = defaultColorPalette,
): BannerRenderer {
  return {
    print(banner, bannerColor): void {
      printBanner(banner, bannerColor, colorPalette);
    },
  };
}

export const defaultBannerRenderer: BannerRenderer =
  createDefaultBannerRenderer();
