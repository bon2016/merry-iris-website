### アーキテクチャ概要

**目的**: Web コンテンツ（固定ページ、ブログ）を高速かつ安全に配信し、運用を Strapi で一元管理する。フロントエンドは Next.js、スタイルは TailwindCSS、インフラは GCP（Cloud Run）でコンテナ分離デプロイ。

### システム構成

- **Next.js（App Router 推奨）**
  - React によるフロントエンド。
  - API Route/Route Handler を利用し BFF（Backend for Frontend）としても機能。
  - `lib/` に Strapi 連携用クライアント（サーバーサイドのみ）を配置。

- **BFF（Next.js 内）**
  - 外部システム（Strapi）の API を直接フロントに露出しない。
  - データ整形、キャッシュ、認可境界を担当。

- **Strapi**
  - コンテンツ（ページ/ブログ/メディア）を管理。
  - 公開 API は BFF 経由のみアクセス。

- **TailwindCSS**
  - コンポーネント開発のユーティリティ。
  - `tailwind.config.ts` で独自テーマを管理。

- **GCP（Cloud Run）**
  - Next.js と Strapi を別コンテナでデプロイ。
  - Cloud SQL / Cloud Storage などのマネージドサービスと連携（必要に応じて）。

### トラフィックフロー

1. Client → Next.js（フロント + BFF）
2. Next.js（BFF） → Strapi（サーバー間通信）
3. Next.js レンダリング → Client へ応答

### セキュリティ方針

- Strapi API は外部公開しない（VPC/Egress 制御または認証でガード）。
- フロントは常に BFF 経由でデータ取得。
- 署名付き Cookie / 環境変数で API Key を管理。Secrets は GCP Secret Manager を利用。

### キャッシュ戦略

- BFF での短期キャッシュ（HTTP キャッシュヘッダ/ISR）
- 画像・静的アセットは CDN（Cloud CDN）活用を検討


