import { defaultMessages } from "../i18n/messages.js";
import { defaultColorPalette } from "./color.js";

export interface WaitForEnterStyle {
  muted: string;
  reset: string;
}

export function waitForEnter(
  message = defaultMessages.pressEnterToReturn,
  style?: WaitForEnterStyle,
): Promise<void> {
  const muted = style?.muted ?? defaultColorPalette.gray;
  const reset = style?.reset ?? defaultColorPalette.reset;
  return new Promise((resolve) => {
    process.stdout.write(`${muted}  ${message}${reset}`);

    const onData = () => {
      process.stdin.removeListener("data", onData);
      process.stdin.setRawMode?.(false);
      process.stdin.pause();
      resolve();
    };

    process.stdin.setRawMode?.(true);
    process.stdin.resume();
    process.stdin.once("data", onData);
  });
}
