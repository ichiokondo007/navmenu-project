import type { ThemeProvider } from "./theme.js";
import { defaultTheme } from "./theme.js";

export function createLogger(theme: ThemeProvider) {
  const { palette } = theme;
  return {
    info: (msg: string) => console.log(`${palette.info}${msg}${palette.reset}`),

    success: (msg: string) =>
      console.log(`${palette.success}${msg}${palette.reset}`),

    warn: (msg: string) => console.log(`${palette.warn}${msg}${palette.reset}`),

    error: (msg: string) => console.log(`${palette.error}${msg}${palette.reset}`),
  } as const;
}

export type Logger = ReturnType<typeof createLogger>;

/** Default logger using `defaultTheme`. */
export const log = createLogger(defaultTheme);
