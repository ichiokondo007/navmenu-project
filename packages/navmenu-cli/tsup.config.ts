import { defineConfig } from "tsup";

export default defineConfig([
  // ライブラリ本体
  {
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: true,
    clean: true,
    sourcemap: true,   // or false: ソースマップ不要なら
    splitting: false,
    bundle: true,
    target: "node20",
    outDir: "dist",
  },
  // CLI エントリ
  {
    entry: ["src/bin/navmenu.ts"],
    format: ["esm"],
    dts: false,        //  CLI 用の .d.ts は出さない
    clean: false,      // ライブラリの dist を消さない
    sourcemap: false,
    splitting: false,
    bundle: true,
    target: "node20",
    outDir: "dist/bin",
  },
]);
