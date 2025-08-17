### TailwindCSS ガイド（独自テーマ）

**目的**: ユーティリティファーストで開発速度を高めつつ、独自テーマでブランド一貫性を担保する。

### セットアップ（Next.js 前提）

- PostCSS/Tailwind を導入し、`globals.css` で `@tailwind base; @tailwind components; @tailwind utilities;` を宣言。
- `content` にテンプレート探索パス（`app/**/*.{ts,tsx,mdx}`, `components/**/*.{ts,tsx}` 等）を網羅。

### `tailwind.config.ts` 例（テーマ拡張）

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#7B5AF7',
          fg: '#120531',
          bg: '#F6F3FF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
}

export default config
```

### コンポーネント指針

- デザイントークン（`brand`, `spacing`, `radius`）を活用し、一貫した UI を維持。
- 複雑なスタイルは `@layer components` で抽象化（`globals.css`）。
- ダークモードは `class` 戦略で `html.dark` を切替。

### 例: ボタンプリミティブ

```css
/* globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn {
    @apply inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors;
  }
  .btn-primary {
    @apply bg-brand text-white hover:bg-violet-600;
  }
  .btn-outline {
    @apply border border-brand text-brand bg-white hover:bg-brand/5;
  }
}
```

### 運用

- デザイントークンは PR レビュー対象。破壊的変更はメジャーバンプ。
- 可能なら Storybook を併用し UI 回帰を抑制。


