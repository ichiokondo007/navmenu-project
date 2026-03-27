# @kd1-labs/navmenu-cli

[npm version](https://www.npmjs.com/package/@kd1-labs/navmenu-cli)
[Node.js](https://nodejs.org/)

開発ツール向けの対話型 CLI フレームワークです。[Inquirer](https://github.com/SBoudrias/Inquirer.js) ベースのメニューをJSON定義のみで構築可能なライブラリです。

## 要件

- **Node.js 20 以上**（`package.json` の `engines` と同じ）

## インストール

```bash
npm install @kd1-labs/navmenu-cli
```

```bash
pnpm add @kd1-labs/navmenu-cli
```

```bash
yarn add @kd1-labs/navmenu-cli
```

## クイックスタート（JSON）

プロジェクトに `navmenu.json` を置き、次で起動できます（パス省略時はカレントの `./navmenu.json`）。

```bash
npx navmenu
# または
npx navmenu ./path/to/navmenu.json
```

## リポジトリ・サンプル

- **モノレポ（開発・Issue）**: [navmenu-project](https://github.com/kd1-labs/navmenu-project)
- **完全な JSON サンプル**: `[examples/basic](https://github.com/kd1-labs/navmenu-project/tree/main/examples/basic)`（`navmenu.json` と実行手順はリポジトリ README を参照）

npm 未公開のソースから試す場合は、[リポジトリをクローン](https://github.com/kd1-labs/navmenu-project)してルート README の手順に従ってください（`pnpm install` → `pnpm build` など）。

## Usage — TypeScript（ハンドラ）

```typescript
#!/usr/bin/env node
import {
  createCli,
  runStep,
  runSequential,
  runForeground,
  createLogger,
  defaultTheme,
  waitForEnter,
} from "@kd1-labs/navmenu-cli";

const log = createLogger(defaultTheme);

createCli({
  theme: defaultTheme,
  banner: "MY PROJECT",
  title: "My Project DevTool",
  menus: [
    {
      name: "Run Playwright Tests",
      value: "test",
      handler: async () => {
        runStep({ label: "Playwright", cmd: "pnpm exec playwright test" });
        await waitForEnter();
      },
    },
    {
      name: "Dev Server",
      value: "dev",
      handler: async () => {
        await runForeground({ label: "Dev Server", cmd: "pnpm run dev" });
      },
    },
  ],
});
```

## Usage — JSON（ハンドラなし）

メニューを JSON で定義し、アクションは `command` / `menu` / `confirm` / `table` など。パンくずは `TOP > Submenu` のように表示され、ネスト時は **戻る** / **TOPへ** が自動で入ります。

```bash
npx navmenu ./navmenu.json
```

```typescript
import { fileURLToPath } from "node:url";
import { createCliFromConfigFile } from "@kd1-labs/navmenu-cli";

await createCliFromConfigFile(
  fileURLToPath(new URL("./navmenu.json", import.meta.url)),
);
```

## バナー・テーマ（DI）

`ThemeProvider` と `BannerRenderer` を実装または継承し、`createCli` / `createCliFromNavConfig` に渡します。

- **ThemeProvider**: パレット（info / success / warn / error）と `formatBreadcrumb(segments)`
- **BannerRenderer**: `print(banner?, bannerColor?)`

### banner 設定形式（JSON）

`banner` は後方互換ありで次の 3 形式を利用できます。

1. 文字列（後方互換）
2. `type: "text"`（`figlet` でリアルタイム ASCII 変換）
3. `type: "file"`（ファイル内容をそのまま表示）

```json
{
  "banner": "Example CLI"
}
```

```json
{
  "banner": {
    "type": "text",
    "text": "Example CLI"
  }
}
```

```json
{
  "banner": {
    "type": "file",
    "path": "./banner.txt"
  }
}
```

`type: "file"` の `path` は、`navmenu.json` ファイルの配置ディレクトリからの相対パスで解決されます。

## エクスポート一覧

### Core


| Export                           | 説明                                |
| -------------------------------- | ----------------------------------- |
| `createCli(config)`              | ハンドラベースの対話 CLI            |
| `createCliFromNavConfig(config)` | パース済み `NavMenuConfig` から実行 |
| `createCliFromConfigFile(path)`  | JSON ファイルを読み込んで実行       |
| `parseNavMenuConfigJson(json)`   | JSON 文字列のパースと検証           |
| `assertNavMenuRefs(config)`      | `menuId` 参照の検証                 |


### Runner / UI


| Export                                        | 説明                               |
| --------------------------------------------- | ---------------------------------- |
| `runStep`, `runSequential`, `runForeground`   | シェル実行ヘルパー                 |
| `runCommand`                                  | stdout/stderr を取得する非同期実行 |
| `createLogger(theme)`                         | テーマ付きログ                     |
| `printTable`, `waitForEnter`, `showScreen`, … | UI ヘルパー                        |


### 型

`Step`, `MenuDefinition`, `CliConfig`, `NavMenuConfig`, `NavMenuAction`, `ThemeProvider`, `BannerRenderer`, など。

## CLI バイナリ

`package.json` の `bin` で `navmenu` を公開しています。インストール後:

```bash
navmenu path/to/navmenu.json
```

引数を省略すると、カレントディレクトリの `./navmenu.json` を使います。

## 開発者向け（モノレポ）

このパッケージは [navmenu-project](https://github.com/kd1-labs/navmenu-project) 内で開発されています。クローン後のビルド・サンプル・公開手順は **リポジトリ直下の [README.md](https://github.com/kd1-labs/navmenu-project/blob/main/README.md)** を参照してください。

```bash
# リポジトリルートで
pnpm install
pnpm build
pnpm --filter @kd1-labs/navmenu-cli run typecheck
```

## ライセンス

MIT