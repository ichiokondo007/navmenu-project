import { defaultColorPalette, type ColorPalette } from "./color.js";

const PRESET_KEYS: readonly (keyof ColorPalette)[] = [
  "blue",
  "cyan",
  "orange",
  "green",
  "red",
  "gray",
  "reset",
] as const;

function presetKeyFromString(value: string): keyof ColorPalette | undefined {
  const lower = value.toLowerCase();
  for (const k of PRESET_KEYS) {
    if (lower === k) {
      return k;
    }
  }
  return undefined;
}

/**
 * Resolves a single color value: preset name (case-insensitive) uses `palette`,
 * otherwise the string is returned as-is (e.g. raw ANSI).
 */
export function resolveColorToken(
  value: string,
  palette: ColorPalette,
): string {
  const key = presetKeyFromString(value);
  if (key !== undefined) {
    return palette[key];
  }
  return value;
}

/**
 * Resolves `colors` partial: each value may be a preset name (resolved with
 * {@link defaultColorPalette}) or a raw ANSI string.
 */
export function resolvePartialColors(
  partial: Partial<ColorPalette> | undefined,
): Partial<ColorPalette> | undefined {
  if (!partial) {
    return undefined;
  }
  const out: Partial<ColorPalette> = {};
  for (const key of PRESET_KEYS) {
    const v = partial[key];
    if (v !== undefined) {
      out[key] = resolveColorToken(v, defaultColorPalette);
    }
  }
  return out;
}

/**
 * Resolves banner color: preset name uses merged palette slot, undefined stays undefined.
 */
export function resolveBannerColorToken(
  token: string | undefined,
  palette: ColorPalette,
): string | undefined {
  if (token === undefined) {
    return undefined;
  }
  return resolveColorToken(token, palette);
}
