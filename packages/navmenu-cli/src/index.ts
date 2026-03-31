// Core
export { createCli } from "./create-cli.js";
export {
  createCliFromConfigFile,
  createCliFromNavConfig,
  type CreateCliFromNavConfigOptions,
} from "./create-cli-from-config.js";

// Config / JSON
export {
  assertNavMenuRefs,
  messageOverridesSchema,
  navMenuConfigSchema,
  parseNavMenuConfigJson,
  parseNavMenuConfigUnknown,
  type NavMenuAction,
  type NavMenuConfig,
  type NavMenuMessageOverrides,
} from "./config/nav-menu-schema.js";

// I18n
export {
  defaultMessages,
  jaMessages,
  enMessages,
  resolveMessagesForNavConfig,
  type Messages,
} from "./i18n/messages.js";

// Types
export type {
  Step,
  MenuEntry,
  MenuDefinition,
  CliConfig,
  CliScreenLayout,
  BannerConfig,
  BannerTextConfig,
  BannerFileConfig,
} from "./types.js";

// Runner
export { runStep, runSequential, runForeground } from "./runner.js";

// Services
export {
  runCommand,
  type CommandResult,
  type CommandOptions,
} from "./services/command.service.js";

// UI utilities
export {
  color,
  defaultColorPalette,
  mergeColorPalette,
  type ColorPalette,
} from "./ui/color.js";
export {
  resolveBannerColorToken,
  resolveColorToken,
  resolvePartialColors,
} from "./ui/color-resolve.js";
export { createLogger, log, type Logger } from "./ui/logger.js";
export { createSpinner } from "./ui/spinner.js";
export { waitForEnter, type WaitForEnterStyle } from "./ui/pause.js";
export { printTable } from "./ui/table.js";
export { printBanner } from "./ui/banner.js";
export { showScreen, type ShowScreenOptions } from "./ui/screen.js";
export { SELECT_PAGE_SIZE, SELECT_THEME } from "./ui/prompt-config.js";
export {
  createThemeFromPalette,
  createThemeFromPartialColors,
  defaultTheme,
  type ThemePalette,
  type ThemeProvider,
} from "./ui/theme.js";
export {
  createDefaultBannerRenderer,
  defaultBannerRenderer,
  type BannerRenderer,
} from "./ui/banner-renderer.js";
