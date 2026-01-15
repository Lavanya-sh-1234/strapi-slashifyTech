import type { Schema, Struct } from '@strapi/strapi';

export interface BlogHeading extends Struct.ComponentSchema {
  collectionName: 'components_blog_headings';
  info: {
    displayName: 'heading';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface BlogList extends Struct.ComponentSchema {
  collectionName: 'components_blog_lists';
  info: {
    displayName: 'list';
  };
  attributes: {
    items: Schema.Attribute.JSON;
  };
}

export interface BlogParagraph extends Struct.ComponentSchema {
  collectionName: 'components_blog_paragraphs';
  info: {
    displayName: 'paragraph';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface BlogRelatedPosts extends Struct.ComponentSchema {
  collectionName: 'components_blog_related_posts';
  info: {
    displayName: 'relatedPosts';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface CaseStudyBanners extends Struct.ComponentSchema {
  collectionName: 'components_case_study_banners';
  info: {
    displayName: 'banners';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.Text;
  };
}

export interface CaseStudyClientOverview extends Struct.ComponentSchema {
  collectionName: 'components_case_study_client_overviews';
  info: {
    displayName: 'client overview';
    icon: 'user';
  };
  attributes: {
    items: Schema.Attribute.Component<'case-study.items', true>;
    title: Schema.Attribute.String;
  };
}

export interface CaseStudyItems extends Struct.ComponentSchema {
  collectionName: 'components_case_study_items';
  info: {
    displayName: 'items';
    icon: 'bulletList';
  };
  attributes: {
    iconName: Schema.Attribute.String;
    label: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface CaseStudyItemsText extends Struct.ComponentSchema {
  collectionName: 'components_case_study_items_texts';
  info: {
    displayName: 'itemsText';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface CaseStudyListCards extends Struct.ComponentSchema {
  collectionName: 'components_case_study_list_cards';
  info: {
    displayName: 'listCards';
  };
  attributes: {
    category: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    listTitle: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
  };
}

export interface CaseStudySections extends Struct.ComponentSchema {
  collectionName: 'components_case_study_sections';
  info: {
    displayName: 'sections';
  };
  attributes: {
    banners: Schema.Attribute.Component<'case-study.banners', true>;
    itemsText: Schema.Attribute.Component<'case-study.items-text', true>;
    list: Schema.Attribute.JSON;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    type: Schema.Attribute.String;
  };
}

export interface CaseStudyText extends Struct.ComponentSchema {
  collectionName: 'components_case_study_texts';
  info: {
    displayName: 'text';
  };
  attributes: {};
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'caseStudySeo';
    icon: 'code';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog.heading': BlogHeading;
      'blog.list': BlogList;
      'blog.paragraph': BlogParagraph;
      'blog.related-posts': BlogRelatedPosts;
      'case-study.banners': CaseStudyBanners;
      'case-study.client-overview': CaseStudyClientOverview;
      'case-study.items': CaseStudyItems;
      'case-study.items-text': CaseStudyItemsText;
      'case-study.list-cards': CaseStudyListCards;
      'case-study.sections': CaseStudySections;
      'case-study.text': CaseStudyText;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
