## Strapi スキーマ

Strapi で管理するスキーマに関するドキュメントです。

---

### Collection types（コレクションタイプ）

#### 記事・ニュース・分類

##### blog_channel（i18n: OFF）

- name: string (required)
- slug: uid (unique) — 例: blog / devlog / tech
- description: text
- hero: component `common.hero`
- seo: component `common.seo`

##### article（i18n: ON）

- title: string (required)
- slug: uid (unique, from title)
- channel: relation many-to-one → `blog_channel` (required)
- excerpt: text
- cover: media
- body_md: text (Markdown, required)
- tags: relation many-to-many ↔ `tag`
- categories: relation many-to-many ↔ `category`
- series: relation many-to-one → `series`
- series_order: integer
- canonical_url: string
- featured: boolean
- reading_time: integer
- seo: component `common.seo`
- 備考: 著者は `article_author`（中間コレクション）で管理

##### news_item（i18n: ON）

- title: string (required)
- slug: uid (unique)
- publish_date: date
- news_type: enum `press_release` | `notice` | `event`
- pin: boolean
- external_link: string
- body_md: text (Markdown)
- seo: component `common.seo`
- 備考: 著者は `news_author`（中間コレクション）で管理

##### tag（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- description: text

##### category（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- description: text
- parent: relation many-to-one → `category`

##### series（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- description: text

---

#### 実績・仕事・サービス

##### portfolio_project（i18n: ON）

- title: string (required)
- slug: uid (unique)
- summary: text
- hero_image: media
- client: relation many-to-one → `organization`
- client_display_name: string（NDA時の匿名表示）
- audiences: relation many-to-many ↔ `audience_segment`
- industries: relation many-to-many ↔ `industry`
- technologies: relation many-to-many ↔ `technology`
- period_start: date / period_end: date
- status: enum `planned` | `in_progress` | `delivered` | `ongoing` | `archived`
- outcomes: repeatable component `metrics.kpi`
- gallery: repeatable component `media.gallery_item`
- links: repeatable component `common.link_out`
- featured: boolean / weight: integer
- body_md: text (Markdown)
- seo: component `common.seo`
- 備考: チームは `project_team_member`（中間コレクション）で管理

##### work_story（i18n: ON）

- title: string (required)
- slug: uid (unique)
- project: relation many-to-one → `portfolio_project`
- lead: text
- cover: media
- body_md: text (Markdown)
- featured: boolean
- seo: component `common.seo`
- 備考: 著者は `work_author`（中間コレクション）で管理

##### service（i18n: ON）

- name: string (required)
- slug: uid (unique)
- summary: text
- icon: media
- description_md: text (Markdown)
- price_from: decimal / currency: enum
- features: repeatable component `common.bullet`
- use_cases_md: text (Markdown)
- audiences: relation many-to-many ↔ `audience_segment`
- related_projects: relation many-to-many ↔ `portfolio_project`
- cta_block: component `common.cta_block`
- seo: component `common.seo`

---

#### 人・組織・タクソノミー

##### person（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- avatar: media
- title: string
- short_bio: text
- bio_md: text (Markdown)
- email: email / website: string
- social_links: repeatable component `common.social_link`
- is_author: boolean
- user: relation one-to-one → `plugin::users-permissions.user`

##### organization（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- website: string
- description: text
- logo: media
- industry: relation many-to-one → `industry`
- confidentiality: enum `public` | `name_masked` | `nda`

##### audience_segment（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- description: text

##### industry（i18n: OFF）

- name: string (required)
- slug: uid (unique)

##### technology（i18n: OFF）

- name: string (required)
- slug: uid (unique)
- type: enum（例 `language` / `framework` / `service` / `tool`）
- doc_url: string

---

#### 中間（リンク）コレクション（役割・順序の付与）

##### article_author

- article: relation many-to-one → `article` (required)
- person: relation many-to-one → `person` (required)
- role: enum `primary` | `contributor` | `editor`
- order: integer

##### news_author

- news_item: relation many-to-one → `news_item` (required)
- person: relation many-to-one → `person` (required)
- role: enum（上記同様）
- order: integer

##### work_author

- work_story: relation many-to-one → `work_story` (required)
- person: relation many-to-one → `person` (required)
- role: enum（上記同様）
- order: integer

##### project_team_member

- project: relation many-to-one → `portfolio_project` (required)
- person: relation many-to-one → `person` (required)
- role_title: string
- responsibility: text
- order: integer

---

#### 任意：問い合わせ保存

##### contact_submission（i18n: OFF, PII 取扱注意）

- name: string
- email: email
- phone: string
- message: text
- consent: boolean
- received_at: datetime

---

### Single types（シングルタイプ）

##### home

- hero: component `common.hero`
- overview_md: text (Markdown)
- featured_portfolio_mode: enum `manual` | `latest`
- featured_portfolios: relation many-to-many ↔ `portfolio_project`（max 3）
- featured_articles_mode: enum `manual` | `latest_by_channel`
- featured_channel: relation many-to-one → `blog_channel`
- featured_articles: relation many-to-many ↔ `article`（max 3）
- cta_section: component `common.cta_block`
- seo: component `common.seo`

##### about

- hero: component `common.hero`
- body_md: text (Markdown)
- cards: repeatable component `section.card_item`
- cta_block: component `common.cta_block`
- seo: component `common.seo`

##### portfolio_index

- hero: component `common.hero`
- lead_md: text (Markdown)
- default_filters: JSON
- seo: component `common.seo`

##### services_index

- hero: component `common.hero`
- lead_md: text (Markdown)
- seo: component `common.seo`

##### works_index

- hero: component `common.hero`
- lead_md: text (Markdown)
- seo: component `common.seo`

##### blog_index

- hero: component `common.hero`
- lead_md: text (Markdown)
- seo: component `common.seo`

##### news_index

- hero: component `common.hero`
- lead_md: text (Markdown)
- seo: component `common.seo`

##### faq

- faqs: repeatable component `faq.faq_item`
- cta_block: component `common.cta_block`
- seo: component `common.seo`

##### contact

- hero: component `common.hero`
- intro_md: text (Markdown)
- phone: string
- email: email
- address_md: text (Markdown)
- social_links: repeatable component `common.social_link`
- form_notice_md: text (Markdown)
- privacy_link: component `common.link_out`
- seo: component `common.seo`

##### privacy

- body_md: text (Markdown)
- seo: component `common.seo`

##### site_settings

- default_seo: component `common.seo`
- navigation_header: component `nav.menu`
- navigation_footer: component `nav.menu`
- social_links: repeatable component `common.social_link`

---

### Components（コンポーネント）

#### 共通（Common）

##### common.seo

- meta_title: string
- meta_description: string
- og_image: media
- noindex: boolean

##### common.hero

- title: string (required)
- subtitle: string
- background_media: media
- ctas: repeatable component `common.cta`

##### common.cta

- label: string (required)
- href: string (required)
- style: enum `primary` | `secondary` | `link`
- tracking_id: string

##### common.cta_block

- heading: string
- body_md: text (Markdown)
- ctas: repeatable component `common.cta`

##### common.link_out

- label: string
- url: string

##### common.social_link

- provider: enum `x` | `github` | `linkedin` | `facebook` | `instagram` | `youtube` | `other`
- url: string

##### common.bullet

- text: string

---

#### セクション／表示用

##### section.card_item

- title: string (required)
- summary_md: text (Markdown)
- image: media
- link: component `common.link_out`

##### faq.faq_item

- question: string (required)
- answer_md: text (Markdown, required)
- category: string

---

#### メトリクス／メディア

##### metrics.kpi

- label: string (required)
- value: string (required)
- context: string

##### media.gallery_item

- image: media (required)
- caption: string
- alt: string

---

#### ナビゲーション

##### nav.menu

- items: repeatable component `nav.menu_item`

##### nav.menu_item

- label: string (required)
- href: string (required)
- children: repeatable component `nav.menu_item`