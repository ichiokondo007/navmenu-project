# navmenu-project

`@kd1-labs/navmenu-cli` の開発・公開用モノレポです。

## 1. 前提

- Node.js 20 以上
- pnpm 9 以上

## 2. セットアップ

```bash
pnpm install
```

## 3. ローカル開発

### CLI パッケージをビルド

```bash
pnpm build
```

### 型チェック

```bash
pnpm --filter @kd1-labs/navmenu-cli run typecheck
```

### ウォッチ開発

```bash
pnpm dev
```

## 4. サンプル実行

```bash
pnpm example
```

`examples/basic/navmenu.json` を使って、`navmenu` の JSON 駆動メニューを確認できます。

## 5. GitHub 公開向け運用

- 公開対象: `packages/navmenu-cli`
- リポジトリはモノレポとして管理し、公開パッケージは `files` 設定で `dist` のみに限定
- ドキュメントは `packages/navmenu-cli/README.md` を npm 表示用として維持

## 6. npm 公開手順（@kd1-labs/navmenu-cli）

1. ログイン

```bash
npm login
```

2. 最終確認（型チェック + ビルド）

```bash
pnpm --filter @kd1-labs/navmenu-cli run prepublishOnly
```

3. 公開

```bash
pnpm --filter @kd1-labs/navmenu-cli exec npm publish --access public
```

補足:
- `publishConfig.access` は `public` 設定済みです。
- スコープ付き初回公開では `--access public` の明示を推奨します。
