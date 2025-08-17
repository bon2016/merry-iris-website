import type { StrapiApp } from '@strapi/strapi/admin';

export default {
  config: {
    locales: [
      // 'ar',
      // 'fr',
      // 'cs',
      // 'de',
      // 'dk',
      // 'es',
      // 'he',
      // 'id',
      // 'it',
      'ja',
      // 'ko',
      // 'ms',
      // 'nl',
      // 'no',
      // 'pl',
      // 'pt-BR',
      // 'pt',
      // 'ru',
      // 'sk',
      // 'sv',
      // 'th',
      // 'tr',
      // 'uk',
      // 'vi',
      // 'zh-Hans',
      // 'zh',
    ],
    translations: {
      ja: {
        'Auth.form.welcome.title': 'ようこそ',
        'Auth.form.welcome.subtitle': 'ログインしてください',
        'Collection Types': 'コレクションタイプ',
        'Discover your application!': 'アプリケーションを探る',
        'Done': '完了',
        'Email': 'メールアドレス',
      },
    },
  },
  bootstrap(app: StrapiApp) {
    console.log(app);
  },
};
