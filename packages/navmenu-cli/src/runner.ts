import { execSync, spawn, type ExecSyncOptions } from "node:child_process";
import { defaultMessages, type Messages } from "./i18n/messages.js";
import type { Step } from "./types.js";

const defaultOpts: ExecSyncOptions = {
  cwd: process.cwd(),
  stdio: "inherit",
  env: { ...process.env, FORCE_COLOR: "1" },
};

/** 単一ステップを実行（ラベル + コマンド表示） */
export function runStep(step: Step, opts?: ExecSyncOptions): void {
  console.log(`\n▶ ${step.label}`);
  console.log(`  $ ${step.cmd}`);
  execSync(step.cmd, { ...defaultOpts, ...opts });
}

/** 複数ステップを直列実行（進捗番号付き、1つ失敗で中断） */
export function runSequential(
  steps: Step[],
  opts?: ExecSyncOptions & { messages?: Messages },
): void {
  const messages = opts?.messages ?? defaultMessages;
  const total = steps.length;
  for (let i = 0; i < total; i++) {
    const step = steps[i];
    console.log(`\n▶ [${i + 1}/${total}] ${step.label}`);
    console.log(`  $ ${step.cmd}`);
    execSync(step.cmd, { ...defaultOpts, ...opts });
  }
  console.log(`\n${messages.stepsCompleted(total)}`);
}

/**
 * フォアグラウンドでコマンドを実行し、終了まで待機する。
 * Ctrl+C (SIGINT) で子プロセスを停止してから resolve する。
 * dev server のような長時間プロセス向け。
 */
export function runForeground(
  step: Step,
  options?: { messages?: Messages },
): Promise<number | null> {
  const messages = options?.messages ?? defaultMessages;
  return new Promise((resolve) => {
    console.log(`\n▶ ${step.label}`);
    console.log(`  $ ${step.cmd}`);
    console.log(`  ${messages.ctrlCToStop}\n`);

    const child = spawn(step.cmd, {
      cwd: process.cwd(),
      stdio: "inherit",
      env: { ...process.env, FORCE_COLOR: "1" },
      shell: true,
    });

    const onSignal = () => {
      child.kill("SIGTERM");
    };
    process.on("SIGINT", onSignal);
    process.on("SIGTERM", onSignal);

    child.on("close", (code) => {
      process.off("SIGINT", onSignal);
      process.off("SIGTERM", onSignal);
      resolve(code);
    });
  });
}
