import type { Core } from '@strapi/strapi';

const seeds = {
  blogChannel: {
    uid: "api::blog-channel.blog-channel",
    filterKey: 'slug',
    values: [
      {
        name: 'Blog',
        slug: 'blog',
        description: 'Blog内検索ページです。近況・雑記から目的の記事を探せます。',
        seo: {
          meta_title: 'Blog｜近況・雑記 – {site_name}',
          meta_description: 'Blog内検索ページです。近況・雑記から目的の記事を探せます。'
        }
      },
      {
        name: 'Devlog',
        slug: 'devlog',
        description: "進行中の開発や検証の途中経過、障害対応のメモを記録する開発ログ一覧です。後で整える前の“生ログ”を中心に公開します。",
        seo: {
          meta_title: 'Devlog｜開発メモ・試行錯誤 – {site_name}',
          meta_description: '進行中の開発や検証の途中経過、障害対応のメモを記録する開発ログ一覧です。後で整える前の“生ログ”を中心に公開します。'
        }
      },
      {
        name: 'Tech',
        slug: 'tech',
        description: 'TypeScript・GraphQL・DDD・Kubernetes・CMS設計など、実務で役立つ実装ノウハウやベストプラクティスを体系的にまとめた技術記事一覧です。',
        seo: {
          meta_title: 'Tech｜実装ノウハウとナレッジ – {site_name}',
          meta_description: 'TypeScript・GraphQL・DDD・Kubernetes・CMS設計など、実務で役立つ実装ノウハウやベストプラクティスを体系的にまとめた技術記事一覧です。'
        }
      }
    ],
  },
}

export const run = async (strapi: Core.Strapi) => {
  const store = strapi.store({
    environment: strapi.config.environment,
    type: 'plugin',
    name: 'seed',
  });
  const done = await store.get({key: 'seed'})
  if (done) await store.delete({key: 'seed'})
  for (const key in seeds) {
    const seed = seeds[key]
    const uid = seed.uid
    const values = seed.values
    const filterKey = seed.filterKey

    const documents = await strapi.documents(uid)

    for (const value of values) {
      const data = await documents.findMany({
        filters: {
          [filterKey]: value[filterKey]
        }
      })
      
      if (data.length) continue
      await documents.create({
        data: value,
        status: 'published'
      })
    }
  }
  await store.set({key: 'seed', value: true})
};
