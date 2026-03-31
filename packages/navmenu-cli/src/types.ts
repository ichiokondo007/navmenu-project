import type { Messages } from "./i18n/messages.js";
import type { ColorPalette } from "./ui/color.js";
import type { BannerRenderer } from "./ui/banner-renderer.js";
import type { ThemeProvider } from "./ui/theme.js";

/** Optional screen header below the banner (`border` empty string skips rule lines). */
export interface CliScreenLayout {
  border?: string;
  titleTemplate?: string;
}

export interface Step {
  label: string;
  cmd: string;
}

export interface MenuEntry {
  name: string;
  value: string;
  description?: string;
}

export interface MenuDefinition {
  name: string;
  value: string;
  description?: string;
  handler: () => Promise<void>;
}

export type BannerTextConfig = {
  type: "text";
  text: string;
};

export type BannerFileConfig = {
  type: "file";
  path: string;
  /**
   * Resolved banner contents. Filled internally after loading config file.
   */
  content?: string;
};

export type BannerConfig = string | BannerTextConfig | BannerFileConfig;

export interface CliConfig {
  /** ASCII art banner setting or a function that prints custom banner */
  banner?: BannerConfig | (() => void);
  /** Title shown below the banner (default: "Main Menu") */
  title?: string;
  /** Menu definitions for the CLI */
  menus: MenuDefinition[];
  /** Banner color (ANSI escape code). Defaults to blue. */
  bannerColor?: string;
  /** Optional screen border / title template (`{title}`). */
  screen?: CliScreenLayout;
  /**
   * Partial ANSI palette (merged with defaults). Ignored if `theme` is set.
   */
  colors?: Partial<ColorPalette>;
  /** Optional theme for logs / breadcrumb (JSON CLI uses this too). */
  theme?: ThemeProvider;
  /** Optional banner renderer (DI for tests or custom art). */
  bannerRenderer?: BannerRenderer;
  /** Optional i18n messages (defaults to Japanese). */
  messages?: Messages;
}
