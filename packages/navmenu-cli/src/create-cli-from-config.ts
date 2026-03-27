import { confirm, select } from "@inquirer/prompts";
import { readFile } from "node:fs/promises";
import { dirname, isAbsolute, resolve } from "node:path";
import {
  assertNavMenuRefs,
  type NavMenuAction,
  type NavMenuConfig,
  parseNavMenuConfigJson,
} from "./config/nav-menu-schema.js";
import { runForeground, runSequential, runStep } from "./runner.js";
import type { BannerConfig } from "./types.js";
import type { BannerRenderer } from "./ui/banner-renderer.js";
import { defaultBannerRenderer } from "./ui/banner-renderer.js";
import { createLogger } from "./ui/logger.js";
import { SELECT_PAGE_SIZE, SELECT_THEME } from "./ui/prompt-config.js";
import { waitForEnter } from "./ui/pause.js";
import { showScreen } from "./ui/screen.js";
import { printTable } from "./ui/table.js";
import { defaultTheme, type ThemeProvider } from "./ui/theme.js";

const CHOICE_BACK = "__back__";
const CHOICE_TOP = "__top__";
const CHOICE_EXIT = "__exit__";

export interface CreateCliFromNavConfigOptions {
  theme?: ThemeProvider;
  bannerRenderer?: BannerRenderer;
  resolvedBanner?: BannerConfig;
}

function buildBreadcrumb(
  stack: string[],
  config: NavMenuConfig,
  theme: ThemeProvider,
): string {
  const segments = stack.map((id) => config.menus[id]?.label ?? id);
  return theme.formatBreadcrumb(segments);
}

async function dispatchAction(
  action: NavMenuAction,
  stack: string[],
  _config: NavMenuConfig,
): Promise<void> {
  switch (action.type) {
    case "menu":
      stack.push(action.menuId);
      return;

    case "command": {
      if (action.mode === "once") {
        runStep({ label: action.label ?? action.cmd, cmd: action.cmd });
      } else if (action.mode === "sequential") {
        runSequential(action.steps);
      } else {
        await runForeground({
          label: action.label ?? action.cmd,
          cmd: action.cmd,
        });
      }
      await waitForEnter();
      return;
    }

    case "table":
      printTable(action.headers, action.rows);
      await waitForEnter();
      return;

    case "confirm": {
      const ok = await confirm({ message: action.message });
      const next = ok ? action.onYes : action.onNo;
      if (next) {
        await dispatchAction(next, stack, _config);
      }
      return;
    }

  }
}

/**
 * Interactive CLI from a validated {@link NavMenuConfig} (JSON-driven menus).
 */
export async function createCliFromNavConfig(
  config: NavMenuConfig,
  options: CreateCliFromNavConfigOptions = {},
): Promise<void> {
  assertNavMenuRefs(config);
  const theme = options.theme ?? defaultTheme;
  const bannerRenderer = options.bannerRenderer ?? defaultBannerRenderer;
  const log = createLogger(theme);

  const labels = {
    back: config.labels?.back ?? "◀ 戻る",
    top: config.labels?.top ?? "⏫ TOPへ",
    exit: config.labels?.exit ?? "❌ 終了",
  };

  const stack: string[] = [config.rootMenuId];
  const screenBase = {
    banner: options.resolvedBanner ?? config.banner,
    bannerColor: config.bannerColor,
    bannerRenderer,
  };

  while (true) {
    const currentId = stack[stack.length - 1] ?? config.rootMenuId;
    const menu = config.menus[currentId];
    if (!menu) {
      log.error(`Missing menu: ${currentId}`);
      stack.length = 0;
      stack.push(config.rootMenuId);
      continue;
    }

    const depth = stack.length;
    const breadcrumb =
      theme.palette.info +
      buildBreadcrumb(stack, config, theme) +
      theme.palette.reset;

    const screenTitle = config.title
      ? `${config.title} — ${menu.label}`
      : menu.label;

    showScreen(screenTitle, {
      ...screenBase,
      breadcrumb,
    });

    const choices: { name: string; value: string; description?: string }[] =
      menu.items.map((item, i) => ({
        name: item.label,
        value: `u:${String(i)}`,
        description: item.description,
      }));

    if (depth > 1) {
      choices.push({ name: labels.back, value: CHOICE_BACK });
      choices.push({ name: labels.top, value: CHOICE_TOP });
    }

    choices.push({ name: labels.exit, value: CHOICE_EXIT });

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

    if (choice === CHOICE_EXIT) {
      log.info("\nBye! 👋\n");
      process.exit(0);
    }

    if (choice === CHOICE_BACK) {
      if (stack.length > 1) {
        stack.pop();
      }
      continue;
    }

    if (choice === CHOICE_TOP) {
      stack.length = 0;
      stack.push(config.rootMenuId);
      continue;
    }

    if (choice.startsWith("u:")) {
      const idx = Number(choice.slice(2));
      const item = menu.items[idx];
      if (item) {
        try {
          await dispatchAction(item.action, stack, config);
        } catch {
          log.error("\n⚠ エラーが発生しました。\n");
          await waitForEnter();
        }
      }
    }
  }
}

/**
 * Load a JSON file and start the nav CLI.
 */
export async function createCliFromConfigFile(
  filePath: string,
  options?: CreateCliFromNavConfigOptions,
): Promise<void> {
  const raw = await readFile(filePath, "utf8");
  const config = parseNavMenuConfigJson(raw);
  const configDir = dirname(resolve(filePath));
  const resolvedBanner = await resolveBannerConfig(config.banner, configDir);
  await createCliFromNavConfig(config, { ...options, resolvedBanner });
}

async function resolveBannerConfig(
  banner: NavMenuConfig["banner"],
  configDir: string,
): Promise<BannerConfig | undefined> {
  if (!banner || typeof banner === "string" || banner.type === "text") {
    return banner;
  }

  const resolvedPath = isAbsolute(banner.path)
    ? banner.path
    : resolve(configDir, banner.path);
  const content = await readFile(resolvedPath, "utf8");
  return {
    type: "file",
    path: resolvedPath,
    content,
  };
}
