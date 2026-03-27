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
  navMenuConfigSchema,
  parseNavMenuConfigJson,
  parseNavMenuConfigUnknown,
  type NavMenuAction,
  type NavMenuConfig,
} from "./config/nav-menu-schema.js";

// Types
export type {
  Step,
  MenuEntry,
  MenuDefinition,
  CliConfig,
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
export { color } from "./ui/color.js";
export { createLogger, log, type Logger } from "./ui/logger.js";
export { createSpinner } from "./ui/spinner.js";
export { waitForEnter } from "./ui/pause.js";
export { printTable } from "./ui/table.js";
export { printBanner } from "./ui/banner.js";
export { showScreen, type ShowScreenOptions } from "./ui/screen.js";
export { SELECT_PAGE_SIZE, SELECT_THEME } from "./ui/prompt-config.js";
export { defaultTheme, type ThemePalette, type ThemeProvider } from "./ui/theme.js";
export {
  defaultBannerRenderer,
  type BannerRenderer,
} from "./ui/banner-renderer.js";
