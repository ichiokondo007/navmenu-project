import { select } from "@inquirer/prompts";
import type { CliConfig, MenuDefinition } from "./types.js";
import { createLogger } from "./ui/logger.js";
import { SELECT_PAGE_SIZE, SELECT_THEME } from "./ui/prompt-config.js";
import { showScreen } from "./ui/screen.js";
import { defaultBannerRenderer } from "./ui/banner-renderer.js";
import { defaultTheme } from "./ui/theme.js";

function buildChoices(menus: MenuDefinition[]) {
  const menuChoices = menus.map((m) => ({
    name: m.name,
    value: m.value,
    description: m.description,
  }));

  return [
    ...menuChoices,
    { name: "❌ Exit(終了)", value: "__exit__" },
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
    theme = defaultTheme,
    bannerRenderer = defaultBannerRenderer,
  } = config;
  const log = createLogger(theme);
  const choices = buildChoices(menus);
  const handlerMap = new Map<string, MenuDefinition["handler"]>();
  for (const m of menus) {
    handlerMap.set(m.value, m.handler);
  }

  const screenOptions = { banner, bannerColor, bannerRenderer };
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
        log.error("\n⚠ エラーが発生しました。TOPメニューに戻ります。\n");
      }
    }

    showScreen(title, screenOptions);
  }
}
