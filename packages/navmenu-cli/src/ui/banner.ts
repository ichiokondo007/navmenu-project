import figlet from "figlet";
import type { BannerConfig } from "../types.js";
import { defaultColorPalette, type ColorPalette } from "./color.js";

const DEFAULT_BANNER = `
+-------------------------------------------------------------------+
|                                                                   |
| ███╗   ██╗ █████╗ ██╗   ██╗███╗   ███╗███████╗███╗   ██╗██╗   ██╗ |
| ████╗  ██║██╔══██╗██║   ██║████╗ ████║██╔════╝████╗  ██║██║   ██║ |
| ██╔██╗ ██║███████║██║   ██║██╔████╔██║█████╗  ██╔██╗ ██║██║   ██║ |
| ██║╚██╗██║██╔══██║╚██╗ ██╔╝██║╚██╔╝██║██╔══╝  ██║╚██╗██║██║   ██║ |
| ██║ ╚████║██║  ██║ ╚████╔╝ ██║ ╚═╝ ██║███████╗██║ ╚████║╚██████╔╝ |
| ╚═╝  ╚═══╝╚═╝  ╚═╝  ╚═══╝  ╚═╝     ╚═╝╚══════╝╚═╝  ╚═══╝ ╚═════╝  |
|                                            powered by @kd1-labs   |
+-------------------------------------------------------------------+
`;

/**
 * Print a banner to the console.
 * @param banner - Custom ASCII art string, a print function, or undefined for default
 * @param bannerColor - ANSI color code (defaults to blue)
 */
export function printBanner(
  banner?: BannerConfig | (() => void),
  bannerColor?: string,
  colorPalette: ColorPalette = defaultColorPalette,
): void {
  if (typeof banner === "function") {
    banner();
    return;
  }

  let text = DEFAULT_BANNER;
  if (typeof banner === "string") {
    text = figlet.textSync(banner);
  } else if (banner?.type === "text") {
    text = figlet.textSync(banner.text);
  } else if (banner?.type === "file") {
    text = banner.content ?? DEFAULT_BANNER;
  }
  const colorCode = bannerColor ?? colorPalette.blue;
  console.log(`${colorCode}${text}${colorPalette.reset}`);
}
