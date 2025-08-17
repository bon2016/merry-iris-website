### GCP/Cloud Run デプロイガイド

**目的**: Next.js（BFF 含む）と Strapi を別コンテナとして Cloud Run にデプロイし、安全でスケーラブルな運用を実現する。

### 構成概要

- Artifact Registry: コンテナイメージ保管
- Cloud Run サービス:
  - `next-frontend`: Next.js（BFF）
  - `strapi-cms`: Strapi（Public 直公開は避ける）
- ネットワーク/セキュリティ:
  - Strapi へのアクセスは BFF からのみ。Cloud Run の Ingress 設定を「内部 + LB」または「認証必須」に設定
  - サービス間は OIDC（`--add-cloudsql-instances` ではなく、`--set-env-vars` と `--set-secrets` で制御）
  - Secrets は Secret Manager 管理
- ストレージ/DB（必要に応じて）:
  - Cloud SQL（PostgreSQL）: Strapi DB
  - Cloud Storage: メディアアップロード
  - Cloud CDN: 静的アセットの配信

### 環境変数・シークレット例

- Next.js:
  - `STRAPI_URL`: 内部到達可能な Strapi URL（例: `https://strapi-cms-xxxxx-uc.a.run.app`）
  - `STRAPI_TOKEN`: Strapi の API Token（Secret Manager）
- Strapi:
  - `DATABASE_URL` or `DB_*`
  - `STRAPI_ADMIN_JWT`, `APP_KEYS`（Secret Manager）
  - アップロード先の署名キー（Cloud Storage 連携の場合）

### Docker ビルド（例）

```bash
# Next.js
gcloud builds submit --tag REGION-docker.pkg.dev/PROJECT/REPO/next-frontend:$(git rev-parse --short HEAD)

# Strapi
gcloud builds submit cms/ --tag REGION-docker.pkg.dev/PROJECT/REPO/strapi-cms:$(git rev-parse --short HEAD)
```

### Cloud Run デプロイ（例）

```bash
# Next.js（BFF）
gcloud run deploy next-frontend \
  --image REGION-docker.pkg.dev/PROJECT/REPO/next-frontend:TAG \
  --region REGION \
  --platform managed \
  --allow-unauthenticated \
  --cpu 1 --memory 512Mi \
  --max-instances 10 \
  --set-env-vars STRAPI_URL=https://strapi-cms-XXXXX-REGION.a.run.app \
  --set-secrets STRAPI_TOKEN=projects/PROJECT/secrets/STRAPI_TOKEN:latest

# Strapi（非公開推奨: 認証必須 or 内部）
gcloud run deploy strapi-cms \
  --image REGION-docker.pkg.dev/PROJECT/REPO/strapi-cms:TAG \
  --region REGION \
  --platform managed \
  --ingress internal-and-cloud-load-balancing \
  --no-allow-unauthenticated \
  --cpu 1 --memory 1Gi \
  --max-instances 3 \
  --set-secrets APP_KEYS=projects/PROJECT/secrets/STRAPI_APP_KEYS:latest \
  --set-secrets STRAPI_ADMIN_JWT=projects/PROJECT/secrets/STRAPI_ADMIN_JWT:latest
```

### ドメイン/SSL/CDN

- Cloud Run → サーバーレス NEG → External HTTP(S) Load Balancer → Cloud CDN
- ルーティング: `next-frontend` を外向け、Strapi は内部アクセスのみ

### ログ/モニタリング

- Cloud Logging/Monitoring でメトリクス可視化
- 主要 SLI/SLO: レイテンシ、エラーレート、CPU/メモリ、インスタンス上限到達率

### CI/CD（例）

- GitHub Actions で `main` マージ時にビルド・デプロイ
- 重要変数は OIDC + Secret Manager で取得


