import {
  getRouteSeo,
  SITE_URL,
  SITE_NAME,
  SITE_LANGUAGE,
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  LAST_UPDATED,
  canonicalUrl,
} from './seoData';
import { HOME_FAQ, TAX_FAQ, GUIDE_FAQ, ALL_FAQ, type FaqItem } from './faqData';
import { COLUMNS, getColumnBySlug, columnPath } from '../data/columnsData';

export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBAPP_ID = `${SITE_URL}/#webapp`;

interface BreadcrumbSpec {
  name: string;
}

export const BREADCRUMB_LABELS: Record<string, string> = {
  '/tax-calculator': '로또 당첨금 계산기',
  '/statistics': '확률·통계 분석',
  '/columns': '심층 칼럼',
  '/guide': '구매·수령 가이드',
  '/faq': '자주 묻는 질문',
  '/responsible-gaming': '건전 복권 문화',
  '/about': '서비스 소개',
  '/terms': '서비스 이용약관',
  '/privacy': '개인정보처리방침',
  '/my-numbers': '내 번호 보관함',
};

const COLUMN_ARTICLES = COLUMNS.map((article) => ({
  headline: article.title,
  description: article.summary,
  dateModified: article.updatedAt,
  path: columnPath(article.slug),
}));

export function buildFaqPageNode(items: FaqItem[], url: string): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: SITE_LANGUAGE,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function faqItemsForRoute(path: string): FaqItem[] {
  switch (path) {
    case '/':
      return HOME_FAQ;
    case '/tax-calculator':
      return TAX_FAQ;
    case '/guide':
      return GUIDE_FAQ;
    case '/faq':
      return ALL_FAQ;
    default:
      return [];
  }
}

/**
 * 경로별 JSON-LD @graph를 생성합니다.
 * index.html의 사이트 공통 @graph(WebSite·Organization·WebApplication)와 함께
 * 프리렌더 HTML 및 클라이언트(SeoHead)에서 route-jsonld 스크립트로 삽입됩니다.
 */
export function buildRouteJsonLd(path: string): Record<string, unknown>[] {
  const meta = getRouteSeo(path);
  const url = canonicalUrl(meta.path);
  const columnSlug = meta.path.startsWith('/columns/') ? meta.path.split('/')[2] : '';
  const columnArticle = columnSlug ? getColumnBySlug(columnSlug) : undefined;
  const graph: Record<string, unknown>[] = [];

  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: SITE_LANGUAGE,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': WEBAPP_ID },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
    },
    dateModified: LAST_UPDATED,
    datePublished: '2025-01-01',
  };

  if (meta.noindex) {
    webPage['@type'] = 'WebPage';
  }

  // '/'는 WebSite가 대표 URL이므로 별도 WebPage 대신 사이트 대표 정보를 연결합니다.
  if (meta.path === '/') {
    webPage['@id'] = `${SITE_URL}/#webpage`;
    webPage['headline'] = '로또그래 — 무료 로또 6/45 번호 생성·당첨금 계산기·확률 통계';
    webPage['isPartOf'] = { '@id': WEBSITE_ID };
    webPage['mainEntity'] = { '@id': WEBAPP_ID };
  }

  graph.push(webPage);

  if (meta.path !== '/') {
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: `${SITE_URL}/`,
      },
    ];
    if (columnArticle) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: '심층 칼럼',
        item: canonicalUrl('/columns'),
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: columnArticle.title,
        item: url,
      });
    } else {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: BREADCRUMB_LABELS[meta.path] || SITE_NAME,
        item: url,
      });
    }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  const faqItems = faqItemsForRoute(meta.path);
  if (faqItems.length > 0) {
    graph.push(buildFaqPageNode(faqItems, url));
  }

  if (meta.path === '/columns') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#articles`,
      name: '로또그래 데이터 칼럼 아카이브',
      numberOfItems: COLUMN_ARTICLES.length,
      itemListElement: COLUMN_ARTICLES.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: canonicalUrl(article.path),
        item: {
          '@type': 'Article',
          '@id': `${canonicalUrl(article.path)}#article`,
          headline: article.headline,
          description: article.description,
          dateModified: article.dateModified,
          inLanguage: SITE_LANGUAGE,
          author: { '@id': ORGANIZATION_ID },
          publisher: { '@id': ORGANIZATION_ID },
          mainEntityOfPage: canonicalUrl(article.path),
        },
      })),
    });
  }

  if (columnArticle) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      url,
      headline: columnArticle.title,
      name: columnArticle.title,
      description: columnArticle.seoDescription,
      abstract: columnArticle.summary,
      inLanguage: SITE_LANGUAGE,
      datePublished: columnArticle.updatedAt,
      dateModified: columnArticle.updatedAt,
      author: { '@id': ORGANIZATION_ID },
      publisher: { '@id': ORGANIZATION_ID },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      image: [DEFAULT_OG_IMAGE],
      articleSection: columnArticle.category,
      keywords: columnArticle.keywords.join(', '),
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': WEBAPP_ID },
    });
  }

  if (meta.path === '/about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${url}#about`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
    });
  }

  if (meta.path === '/faq') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#collection`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': WEBSITE_ID },
    });
  }

  return graph;
}

export function buildRouteJsonLdDocument(path: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': buildRouteJsonLd(path),
  };
}

/** index.html에 정적으로 들어가는 사이트 공통 JSON-LD @graph */
export const SITE_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ['LottoGrae', '로또그래 - 로또 6/45 번호 생성 & 종합 가이드'],
      description:
        '로또 6/45 번호 자동 생성, 고정수·제외수 필터, 조합 AC값 분석, 로또 당첨금 계산기(실수령액), 확률·통계 및 구매·수령 가이드를 무료로 제공하는 한국어 로또 정보 플랫폼입니다.',
      inLanguage: SITE_LANGUAGE,
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: '로또그래 (LottoGrae)',
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: {
        '@type': 'ImageObject',
        url: DEFAULT_OG_IMAGE,
         width: 1200,
        height: 630,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          email: CONTACT_EMAIL,
          contactType: 'customer support',
          availableLanguage: ['Korean'],
        },
      ],
    },
    {
      '@type': 'WebApplication',
      '@id': WEBAPP_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        '로또 6/45 번호 자동 생성, 고정수 및 제외수 필터, 조합 AC값·총합·홀짝 분석, 로또 당첨금 계산기(실수령액), 확률 통계 분석 제공',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript',
      inLanguage: SITE_LANGUAGE,
      isAccessibleForFree: true,
      featureList: [
        '로또 6/45 번호 자동 생성 (고정수·제외수·패턴 필터)',
        '조합 AC값·총합·홀짝·고저 실시간 분석',
        '로또 당첨금 실수령액 및 공동구매 분배 계산기',
        '로또 확률·통계 데이터 분석',
        '구매·수령 가이드 및 심층 칼럼',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'KRW',
      },
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
};

export type { BreadcrumbSpec };
