import { color } from "./color.js";

/** ANSI palette used by `createLogger`. */
export interface ThemePalette {
  info: string;
  success: string;
  warn: string;
  error: string;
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

export const defaultTheme: ThemeProvider = {
  palette: {
    info: color.cyan,
    success: color.green,
    warn: color.orange,
    error: color.red,
    reset: color.reset,
  },
  formatBreadcrumb(segments: string[]): string {
    return segments.join(" > ");
  },
};
