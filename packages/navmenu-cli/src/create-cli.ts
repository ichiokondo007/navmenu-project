import { select } from "@inquirer/prompts";
import { defaultMessages, type Messages } from "./i18n/messages.js";
import type { CliConfig, MenuDefinition } from "./types.js";
import { createDefaultBannerRenderer } from "./ui/banner-renderer.js";
import { defaultColorPalette, mergeColorPalette } from "./ui/color.js";
import {
  resolveBannerColorToken,
  resolvePartialColors,
} from "./ui/color-resolve.js";
import { createLogger } from "./ui/logger.js";
import { SELECT_PAGE_SIZE, SELECT_THEME } from "./ui/prompt-config.js";
import { showScreen } from "./ui/screen.js";
import { createThemeFromPartialColors } from "./ui/theme.js";

function buildChoices(menus: MenuDefinition[], messages: Messages) {
  const menuChoices = menus.map((m) => ({
    name: m.name,
    value: m.value,
    description: m.description,
  }));

  return [
    ...menuChoices,
    { name: messages.exit, value: "__exit__" },
  ];
}

/**
 * Create and start an interactive CLI with the given configuration.
 *
 * Usage:
 * ```ts
 * createCli({
 *   banner: "MY PROJECT",
 *   title: "My DevTool",
 *   menus: [
 *     { name: "Run tests", value: "test", handler: async () => { ... } },
 *   ],
 * });
 * ```
 */
export async function createCli(config: CliConfig): Promise<void> {
  const {
    menus,
    title = "Main Menu",
    banner,
    bannerColor,
    screen,
    colors,
    theme: themeOption,
    bannerRenderer: bannerRendererOption,
    messages = defaultMessages,
  } = config;

  const resolvedColors = resolvePartialColors(colors);

  const mergedPalette = themeOption
    ? defaultColorPalette
    : mergeColorPalette(resolvedColors);

  const theme = themeOption ?? createThemeFromPartialColors(resolvedColors);

  const bannerRenderer =
    bannerRendererOption ??
    createDefaultBannerRenderer(mergedPalette);

  const log = createLogger(theme);
  const choices = buildChoices(menus, messages);
  const handlerMap = new Map<string, MenuDefinition["handler"]>();
  for (const m of menus) {
    handlerMap.set(m.value, m.handler);
  }

  const screenOptions = {
    banner,
    bannerColor: resolveBannerColorToken(bannerColor, mergedPalette),
    bannerRenderer,
    screen,
  };
  showScreen(title, screenOptions);

  while (true) {
    const choice = await select({
      message: "Select an action\n",
      choices,
      loop: false,
      pageSize: SELECT_PAGE_SIZE,
      theme: SELECT_THEME,
    }).catch(() => "__interrupted__" as const);

    if (choice === "__interrupted__") {
      log.warn("\nBye! 👋");
      process.exit(0);
    }

    if (choice === "__exit__") {
      log.info("\nBye! 👋\n");
      process.exit(0);
    }

    const handler = handlerMap.get(choice);
    if (handler) {
      try {
        await handler();
      } catch {
        log.error(messages.errorReturnToTop);
      }
    }

    showScreen(title, screenOptions);
  }
}
