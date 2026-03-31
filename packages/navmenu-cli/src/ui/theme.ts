import {
  defaultColorPalette,
  mergeColorPalette,
  type ColorPalette,
} from "./color.js";

/** ANSI palette used by `createLogger` and pause prompts. */
export interface ThemePalette {
  info: string;
  success: string;
  warn: string;
  error: string;
  /** Muted text (e.g. pause hint). Defaults to gray if omitted. */
  muted?: string;
  reset: string;
}

/**
 * Theme for logs and breadcrumb formatting.
 * Implement in consuming projects for custom colors / separators.
 */
export interface ThemeProvider {
  readonly palette: ThemePalette;
  formatBreadcrumb(segments: string[]): string;
}

export function createThemeFromPalette(palette: ColorPalette): ThemeProvider {
  return {
    palette: {
      info: palette.cyan,
      success: palette.green,
      warn: palette.orange,
      error: palette.red,
      muted: palette.gray,
      reset: palette.reset,
    },
    formatBreadcrumb(segments: string[]): string {
      return segments.join(" > ");
    },
  };
}

export const defaultTheme: ThemeProvider = createThemeFromPalette(
  defaultColorPalette,
);

/**
 * Merge partial ANSI overrides into the default palette and build a theme.
 */
export function createThemeFromPartialColors(
  partial?: Partial<ColorPalette>,
): ThemeProvider {
  return createThemeFromPalette(mergeColorPalette(partial));
}
