import type { NavMenuMessageOverrides } from "../config/nav-menu-schema.js";

export interface Messages {
  /** e.g. "✅ 3 ステップ完了" */
  stepsCompleted: (total: number) => string;
  /** e.g. "(Ctrl+C で停止)" */
  ctrlCToStop: string;
  /** Navigation: back label */
  back: string;
  /** Navigation: top label */
  top: string;
  /** Navigation: exit label */
  exit: string;
  /** Error shown inside JSON-driven CLI */
  errorOccurred: string;
  /** Error shown inside handler-based CLI */
  errorReturnToTop: string;
  /** Pause prompt */
  pressEnterToReturn: string;
}

export const jaMessages: Messages = {
  stepsCompleted: (total) => `✅ ${total} ステップ完了`,
  ctrlCToStop: "(Ctrl+C で停止)",
  back: "◀ 戻る",
  top: "⏫ TOPへ",
  exit: "❌ 終了",
  errorOccurred: "\n⚠ エラーが発生しました。\n",
  errorReturnToTop: "\n⚠ エラーが発生しました。TOPメニューに戻ります。\n",
  pressEnterToReturn: "Enter で戻る...",
};

export const enMessages: Messages = {
  stepsCompleted: (total) => `✅ ${total} steps completed`,
  ctrlCToStop: "(Ctrl+C to stop)",
  back: "◀ Back",
  top: "⏫ Top",
  exit: "❌ Exit",
  errorOccurred: "\n⚠ An error occurred.\n",
  errorReturnToTop: "\n⚠ An error occurred. Returning to top menu.\n",
  pressEnterToReturn: "Press Enter to return...",
};

/** Default messages (Japanese for backward compatibility) */
export const defaultMessages: Messages = jaMessages;

function applyMessageOverrides(
  base: Messages,
  o: NavMenuMessageOverrides,
): Messages {
  const stepsTpl = o.stepsCompleted;
  return {
    stepsCompleted: stepsTpl
      ? (total) => stepsTpl.replaceAll("{total}", String(total))
      : base.stepsCompleted,
    ctrlCToStop: o.ctrlCToStop ?? base.ctrlCToStop,
    back: o.back ?? base.back,
    top: o.top ?? base.top,
    exit: o.exit ?? base.exit,
    errorOccurred: o.errorOccurred ?? base.errorOccurred,
    errorReturnToTop: o.errorReturnToTop ?? base.errorReturnToTop,
    pressEnterToReturn: o.pressEnterToReturn ?? base.pressEnterToReturn,
  };
}

/**
 * Base messages from `locale`, then apply JSON `messageOverrides`.
 * Does not apply `config.labels` (handled at call site).
 */
export function resolveMessagesForNavConfig(
  locale: "ja" | "en" | undefined,
  overrides: NavMenuMessageOverrides | undefined,
): Messages {
  const base = locale === "en" ? enMessages : jaMessages;
  return overrides ? applyMessageOverrides(base, overrides) : base;
}
