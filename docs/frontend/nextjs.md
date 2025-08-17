### Next.js ガイド（BFF を含む）

**目的**: React による UI 実装、および Route Handler による BFF 層で Strapi を安全に利用する。

### 推奨ディレクトリ構成（例）

```
src/
  app/
    (routes...)
    api/
      content/route.ts         # BFF API（例）
  components/
  lib/
    strapiClient.ts            # サーバーサイド専用クライアント
```

### BFF 設計指針

- フロントからは BFF のみ叩く（直接 Strapi は叩かない）。
- BFF でデータスキーマをフロント向けに整形し、UI は安定した型に依存。
- キャッシュ可能な読み取り系は ISR/HTTP キャッシュを活用。
- 認証・認可は BFF で集約（Cookie/Session）。

### サーバーサイド専用クライアント例

```ts
// lib/strapiClient.ts
import 'server-only';

const STRAPI_URL = process.env.STRAPI_URL!;
const STRAPI_TOKEN = process.env.STRAPI_TOKEN!;

export async function fetchStrapi(path: string, init?: RequestInit) {
  const res = await fetch(`${STRAPI_URL}${path}`, {
    headers: {
      Authorization: `Bearer ${STRAPI_TOKEN}`,
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
    ...init,
  });
  if (!res.ok) throw new Error(`Strapi error: ${res.status}`);
  return res.json();
}
```

### BFF Route Handler 例

```ts
// app/api/content/route.ts
import { NextResponse } from 'next/server';
import { fetchStrapi } from '@/lib/strapiClient';

export async function GET() {
  const data = await fetchStrapi('/api/articles?populate=cover');
  const simplified = data.data.map((a: any) => ({
    id: a.id,
    title: a.attributes.title,
    coverUrl: a.attributes.cover?.data?.attributes?.url ?? null,
  }));
  return NextResponse.json({ articles: simplified }, { status: 200 });
}
```

### ルーティングとレンダリング

- App Router（`app/`）を採用。
- ブログ詳細は動的ルートで ISR を使用可能。

### 環境変数

- `STRAPI_URL`, `STRAPI_TOKEN` はサーバー専用。公開しない。
- 秘密情報は GCP Secret Manager から注入。


