### ローカル開発ガイド

Next.js（BFF）と Strapi をローカルで動かすための手順です。

### 前提

- Node.js LTS（推奨）
- npm または pnpm
- Docker（任意: DB/Storage をローカルで動かす場合）

### 初回セットアップ（例）

```bash
# フロントエンド（Next.js）
cd frontend
npm install
cp .env.example .env.local  # STRAPI_URL/STRAPI_TOKEN を設定
npm run dev

# CMS（Strapi）
cd cms
npm install
cp .env.example .env        # DB などを設定
npm run develop
```

### 環境変数

- Next.js: `STRAPI_URL`, `STRAPI_TOKEN`（サーバー専用）
- Strapi: `DATABASE_*`, `APP_KEYS`, `ADMIN_JWT` など

### 開発フロー

- コンテンツ変更: Strapi で草稿 → 公開
- UI/機能変更: PR を作成してレビュー
- BFF 変更: ルートハンドラのスキーマが UI に与える影響を確認

### テスト

- ユニットテスト: UI/ロジック
- E2E: 主要ユーザーフロー（ブログ一覧→詳細）


