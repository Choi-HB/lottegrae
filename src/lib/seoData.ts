import { COLUMNS } from '../data/columnsData';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  keywords?: string;
  noindex?: boolean;
}

export const SITE_URL = 'https://lottograe.pages.dev';
export const SITE_NAME = '로또그래';
export const SITE_NAME_EN = 'LottoGrae';
export const SITE_LOCALE = 'ko_KR';
export const SITE_LANGUAGE = 'ko-KR';
export const CONTACT_EMAIL = 'lottograe@gmail.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = '로또그래 — 무료 로또 6/45 번호 생성·당첨금 계산기·확률 통계';
export const LAST_UPDATED = '2026-12-19';

export const DEFAULT_KEYWORDS =
  '로또그래, 로또, 로또6/45, 로또번호생성, 로또번호추출기, 로또자동번호, 고정수, 제외수, AC값, 로또당첨금계산기, 로또실수령액계산기, 로또세금, 로또통계, 로또확률, 로또가이드';

/**
 * Cloudflare Pages는 디렉터리 index.html을 가진 하위 경로를
 * 슬래시가 붙은 URL(/tax-calculator/ 등)로 308 리다이렉트로 서비스합니다.
 * canonical·sitemap·og:url·JSON-LD가 실제 최종 URL과 일치하도록 슬래시를 붙입니다.
 */
export function canonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  return `${SITE_URL}${clean}/`;
}

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    description:
      '로또그래는 무료 로또 6/45 번호 자동 생성, 고정수·제외수 필터, 조합 AC값·합계 분석, 로또 당첨금 계산기(실수령액), 확률·통계 및 구매·수령 가이드를 제공합니다.',
    ogTitle: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    ogDescription:
      '고정수·제외수 맞춤 번호 생성, 조합 AC값·합계 실시간 분석, 당첨금 계산기, 확률 통계 및 구매 가이드',
    keywords: DEFAULT_KEYWORDS,
  },
  '/tax-calculator': {
    path: '/tax-calculator',
    title: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    description:
      '2026년 최신 소득세법(200만 원 비과세, 200만 원 초과 22%, 3억 원 초과분 33% 누진세율)을 반영한 로또 실수령액 및 공동구매 분배 계산기입니다.',
    ogTitle: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    ogDescription:
      '로또 당첨금 입력 시 소득세·지방소득세 원천징수 후 실제 통장 입금액과 1인당 분배액을 즉시 계산합니다.',
    keywords:
      '로또 당첨금 계산기, 로또 실수령액 계산기, 로또 세금, 로또 세율 22% 33%, 로또 3등 비과세, 로또 공동구매 분배, 로또 증여세',
  },
  '/statistics': {
    path: '/statistics',
    title: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    description:
      '1/8,145,060 조합 공식, 전체 8,145,060개 조합의 AC값·합계·홀짝 분포, 도박사의 오류 팩트체크, 1게임 기대값(EV) 시뮬레이터를 제공합니다.',
    ogTitle: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    ogDescription:
      '로또 6/45 수학적 조합 공식과 전체 조합 분포, 기대값 시뮬레이터를 데이터 차트와 함께 확인하세요.',
    keywords:
      '로또 확률, 로또 1등 확률, 8145060, 로또 AC값, 로또 통계, 로또 조합 분포, 도박사의 오류, 로또 기대값, 로또 당첨 확률',
  },
  '/columns': {
    path: '/columns',
    title: '로또 데이터 백과 & 심층 칼럼 15편 | 로또그래',
    description:
      '비너스 추첨기 원리, AC값 수학, 연금복권 720+ 비교, 인터넷 구매, 세금·증여, 1등 수령, 도박사의 오류, 판매금 배분, 예측 사기 예방까지 로또 6/45 심층 칼럼 15편을 개별 URL로 제공합니다.',
    ogTitle: '로또 데이터 백과 & 심층 칼럼 15편 | 로또그래',
    ogDescription:
      '로또 추첨 공정성, 조합론적 AC값 분석, 세무·수령 로드맵, 연금복권 비교, 소비자 보호까지 깊이 있는 데이터 아카이브 15편.',
    keywords:
      '로또 칼럼, 로또 비너스 추첨기, 로또 AC값, 로또 조합론, 로또 세무, 로또 증여세, 로또 1등 수령, 연금복권 720+, 로또 인터넷 구매, 로또 판매금 배분',
  },
  '/guide': {
    path: '/guide',
    title: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    description:
      '로또 판매 마감 시간(토요일 오후 8시), 자동·수동·반자동 구매 방법, 온라인·오프라인 구매 비교, 등위별 당첨금 수령 장소(농협 본점) 및 1년 지급 시효를 안내합니다.',
    ogTitle: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    ogDescription:
      '초보자도 쉽게 따라하는 로또 6/45 구매 방법, 추첨 방송, 농협은행 수령 절차 및 분실·훼손 대처법.',
    keywords:
      '로또 구매 방법, 로또 마감 시간, 로또 토요일 마감, 로또 1등 수령, 농협 본점, 로또 당첨금 수령, 로또 지급 기한, 로또 훼손',
  },
  '/faq': {
    path: '/faq',
    title: '로또 6/45 자주 묻는 질문 (FAQ 23선) | 로또그래',
    description:
      '로또 6/45 당첨 확률, AC값, 판매 마감 시간, 당첨금 세금(200만 원 비과세·22%/33%)과 증여세, NH농협은행 본점 수령 절차, 건전한 이용까지 자주 묻는 질문 23선을 정리했습니다.',
    ogTitle: '로또 6/45 자주 묻는 질문 (FAQ 23선) | 로또그래',
    ogDescription:
      '로또 당첨 확률·세금·수령 절차·판매 시간 등 자주 묻는 질문 23선을 한눈에 확인하세요.',
    keywords:
      '로또 FAQ, 로또 자주 묻는 질문, 로또 확률, 로또 세금, 로또 3등 세금, 로또 마감 시간, 로또 수령, 로또 증여세, 도박사의 오류',
  },
  '/responsible-gaming': {
    path: '/responsible-gaming',
    title: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    description:
      '1회 10만 원 구매 한도, 만 19세 미만 구매 금지, 복권기금 공익 사용처, 과몰입 자가진단 테스트 및 1336 무료 상담 안내.',
    ogTitle: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    ogDescription:
      '건강한 복권 소비 수칙과 복권기금의 사회적 역할, 도박 문제 전문 상담(1336) 정보를 안내합니다.',
    keywords:
      '건전 복권, 복권 과몰입, 도박문제 상담 1336, 복권기금, 복권 구매 한도, 만 19세 미만 복권 금지, 자가진단',
  },
  '/about': {
    path: '/about',
    title: '로또그래 소개 및 운영 철학 | 로또그래',
    description:
      '유료 번호 사기를 배제하고 투명한 수학적 도구와 무료 로또 정보를 제공하는 독립 웹 플랫폼 로또그래를 소개합니다.',
    ogTitle: '로또그래 소개 및 운영 철학 | 로또그래',
    ogDescription:
      '완전 무료, 투명한 조합 알고리즘, 건전한 복권 문화를 지향하는 로또그래 플랫폼 소개 및 문의 안내.',
    keywords: '로또그래 소개, 로또그래, LottoGrae, 무료 로또, 로또 정보 사이트, 로또 운영 철학',
  },
  '/terms': {
    path: '/terms',
    title: '서비스 이용약관 | 로또그래',
    description:
      '로또그래 웹 플랫폼의 서비스 이용 조건, 당첨 비보장 면책 조항 및 이용자 권리·의무를 안내합니다.',
    ogTitle: '서비스 이용약관 | 로또그래',
    ogDescription: '로또그래 서비스 이용약관 및 건전한 복권 문화 준수 안내.',
    keywords: '로또그래 이용약관, 서비스 이용약관, 면책 조항',
  },
  '/privacy': {
    path: '/privacy',
    title: '개인정보처리방침 | 로또그래',
    description:
      '로또그래의 개인정보 수집 항목, 보유 기간, Google 애드센스 쿠키 정책 및 보호책임자 연락처를 안내합니다.',
    ogTitle: '개인정보처리방침 | 로또그래',
    ogDescription: '로또그래 개인정보처리방침 및 쿠키 설정 안내.',
    keywords: '로또그래 개인정보처리방침, 개인정보, Google 애드센스, 쿠키 정책',
  },
  '/my-numbers': {
    path: '/my-numbers',
    title: '내 번호 보관함 | 로또그래',
    description:
      '구글 로그인 후 저장한 로또 번호 조합을 회차별로 관리하는 개인 보관함입니다.',
    ogTitle: '내 번호 보관함 | 로또그래',
    ogDescription: '저장한 나만의 로또 번호 조합 관리 페이지.',
    keywords: '내 번호 보관함, 로또 번호 저장, 로또 조합 보관',
    noindex: true,
  },
};

for (const article of COLUMNS) {
  const path = `/columns/${article.slug}`;
  ROUTE_SEO[path] = {
    path,
    title: article.seoTitle,
    description: article.seoDescription,
    ogTitle: article.seoTitle,
    ogDescription: article.seoDescription,
    keywords: [...article.keywords, '로또그래', '로또 6/45'].join(', '),
  };
}

/** 슬래시 유무를 정규화해 SEO 메타를 조회합니다. */
export function normalizeRoutePath(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}` : '/';
}

export function getRouteSeo(path: string): RouteSeoMeta {
  const normalized = normalizeRoutePath(path);
  return ROUTE_SEO[normalized] || ROUTE_SEO['/'];
}

/** 사이트맵에 노출되는 인덱싱 대상 경로 (noindex 제외) */
export const SITEMAP_ROUTES: string[] = Object.values(ROUTE_SEO)
  .filter((meta) => !meta.noindex)
  .map((meta) => meta.path);
