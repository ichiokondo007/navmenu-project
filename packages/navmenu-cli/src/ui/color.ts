export type ColorPalette = {
  blue: string;
  cyan: string;
  orange: string;
  green: string;
  red: string;
  gray: string;
  reset: string;
};

export const defaultColorPalette: ColorPalette = {
  blue: "\x1b[38;5;39m",
  cyan: "\x1b[38;5;45m",
  orange: "\x1b[38;5;208m",
  green: "\x1b[38;5;82m",
  red: "\x1b[38;5;196m",
  gray: "\x1b[90m",
  reset: "\x1b[0m",
};

/** Same as `defaultColorPalette` — kept for backward compatibility. */
export const color = defaultColorPalette;

export function mergeColorPalette(
  partial?: Partial<ColorPalette>,
): ColorPalette {
  return { ...defaultColorPalette, ...partial };
}
