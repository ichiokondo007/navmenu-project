import type { BannerConfig } from "../types.js";
import type { BannerRenderer } from "./banner-renderer.js";
import { defaultBannerRenderer } from "./banner-renderer.js";

export interface ShowScreenOptions {
  banner?: BannerConfig | (() => void);
  bannerColor?: string;
  /** Pre-formatted breadcrumb line (e.g. `TOP > Docker`). */
  breadcrumb?: string;
  bannerRenderer?: BannerRenderer;
}

export function showScreen(
  title = "Main Menu",
  options: ShowScreenOptions = {},
): void {
  console.clear();
  const renderer = options.bannerRenderer ?? defaultBannerRenderer;
  renderer.print(options.banner, options.bannerColor);

  if (options.breadcrumb) {
    console.log(options.breadcrumb);
    console.log("");
  }

  console.log("────────────────────────────────────────────────────────────────");
  console.log(`【${title}】`);
  console.log("────────────────────────────────────────────────────────────────");
  console.log("");
}
