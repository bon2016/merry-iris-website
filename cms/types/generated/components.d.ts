import type { Schema, Struct } from '@strapi/strapi';

export interface CommonBullet extends Struct.ComponentSchema {
  collectionName: 'components_common_bullets';
  info: {
    displayName: 'Bullet';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface CommonCta extends Struct.ComponentSchema {
  collectionName: 'components_common_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    style: Schema.Attribute.Enumeration<['primary', 'secondary', 'link']>;
    tracking_id: Schema.Attribute.String;
  };
}

export interface CommonCtaBlock extends Struct.ComponentSchema {
  collectionName: 'components_common_cta_blocks';
  info: {
    displayName: 'CTA block';
  };
  attributes: {
    body_md: Schema.Attribute.RichText;
    ctas: Schema.Attribute.Component<'common.cta', true>;
    heading: Schema.Attribute.String;
  };
}

export interface CommonHero extends Struct.ComponentSchema {
  collectionName: 'components_common_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    background_media: Schema.Attribute.Media<'images' | 'files'>;
    ctas: Schema.Attribute.Component<'common.cta', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CommonLinkOut extends Struct.ComponentSchema {
  collectionName: 'components_common_link_outs';
  info: {
    displayName: 'Link out';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface CommonSeo extends Struct.ComponentSchema {
  collectionName: 'components_common_seos';
  info: {
    displayName: 'Seo';
  };
  attributes: {
    meta_description: Schema.Attribute.Text;
    meta_title: Schema.Attribute.String;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    og_image: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface CommonSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_common_social_links';
  info: {
    displayName: 'Social link';
  };
  attributes: {
    provider: Schema.Attribute.Enumeration<
      ['x', 'github', 'linkedin', 'facebook', 'instagram', 'youtube', 'other']
    >;
    url: Schema.Attribute.String;
  };
}

export interface FaqItem extends Struct.ComponentSchema {
  collectionName: 'components_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer_md: Schema.Attribute.RichText & Schema.Attribute.Required;
    category: Schema.Attribute.String;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MediaGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_media_gallery_items';
  info: {
    displayName: 'Gallery Item';
  };
  attributes: {
    alt: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface MetricsKpi extends Struct.ComponentSchema {
  collectionName: 'components_metrics_kpis';
  info: {
    displayName: 'KPI';
  };
  attributes: {
    context: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavMenu extends Struct.ComponentSchema {
  collectionName: 'components_nav_menus';
  info: {
    displayName: 'Menu';
  };
  attributes: {
    items: Schema.Attribute.Component<'nav.menu-item', true>;
  };
}

export interface NavMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_nav_menu_items';
  info: {
    displayName: 'Menu Item';
  };
  attributes: {
    children: Schema.Attribute.Component<'nav.menu-item', true>;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionCard extends Struct.ComponentSchema {
  collectionName: 'components_section_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Component<'common.link-out', false>;
    summary_md: Schema.Attribute.RichText;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionImage extends Struct.ComponentSchema {
  collectionName: 'components_section_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    capion: Schema.Attribute.String;
    image: Schema.Attribute.Media<'files' | 'images'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'common.bullet': CommonBullet;
      'common.cta': CommonCta;
      'common.cta-block': CommonCtaBlock;
      'common.hero': CommonHero;
      'common.link-out': CommonLinkOut;
      'common.seo': CommonSeo;
      'common.social-link': CommonSocialLink;
      'faq.item': FaqItem;
      'media.gallery-item': MediaGalleryItem;
      'metrics.kpi': MetricsKpi;
      'nav.menu': NavMenu;
      'nav.menu-item': NavMenuItem;
      'section.card': SectionCard;
      'section.image': SectionImage;
    }
  }
}
