import type { BannerConfig, CliScreenLayout } from "../types.js";
import type { BannerRenderer } from "./banner-renderer.js";
import { defaultBannerRenderer } from "./banner-renderer.js";

const DEFAULT_BORDER =
  "────────────────────────────────────────────────────────────────";
const DEFAULT_TITLE_TEMPLATE = "【{title}】";

export interface ShowScreenOptions {
  banner?: BannerConfig | (() => void);
  bannerColor?: string;
  /** Pre-formatted breadcrumb line (e.g. `TOP > Docker`). */
  breadcrumb?: string;
  bannerRenderer?: BannerRenderer;
  /** Title area: border lines and `{title}` placeholder in `titleTemplate`. */
  screen?: CliScreenLayout;
}

export function showScreen(
  title = "Main Menu",
  options: ShowScreenOptions = {},
): void {
  console.clear();
  const renderer = options.bannerRenderer ?? defaultBannerRenderer;
  renderer.print(options.banner, options.bannerColor);

  const border =
    options.screen?.border !== undefined ? options.screen.border : DEFAULT_BORDER;
  const titleTemplate =
    options.screen?.titleTemplate ?? DEFAULT_TITLE_TEMPLATE;
  const titleLine = titleTemplate.replaceAll("{title}", title);

  if (border.length > 0) {
    console.log(border);
  }
  console.log(titleLine);
  if (border.length > 0) {
    console.log(border);
  }

  if (options.breadcrumb) {
    console.log(options.breadcrumb);
  }

  console.log("");
}
