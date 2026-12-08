export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  noindex?: boolean;
}

export const SITE_URL = 'https://lottograe.pages.dev';

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    description: '로또그래 - 무료 로또 번호 생성, 조합 AC값 분석, 당첨금 계산기 및 통계 가이드를 제공합니다.',
    ogTitle: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    ogDescription: '고정수·제외수 맞춤 번호 생성, 조합 AC값·합계 실시간 분석, 당첨금 계산기, 확률 통계 및 구매 가이드',
  },
  '/tax-calculator': {
    path: '/tax-calculator',
    title: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    description: '2026년 최신 소득세법(200만 원 비과세, 22%/33% 누진세율) 반영 로또 실수령액 및 공동구매 분배 계산기입니다.',
    ogTitle: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    ogDescription: '로또 당첨금 입력 시 소득세·지방소득세 원천징수 후 실제 통장 입금액과 1인당 분배액을 즉시 계산합니다.',
  },
  '/statistics': {
    path: '/statistics',
    title: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    description: '1/8,145,060 조합 공식, AC값 분포, 홀짝·합계 정규분포, 도박사의 오류, 기대수익률 시뮬레이터를 제공합니다.',
    ogTitle: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    ogDescription: '로또 6/45 수학적 조합 공식과 역대 출현 패턴 분포, 기대값 시뮬레이터를 데이터 차트와 함께 확인하세요.',
  },
  '/columns': {
    path: '/columns',
    title: '로또 데이터 백과 & 심층 칼럼 | 로또그래',
    description: '비너스 추첨기 원리, AC값 수학, 1등 수령·세무 로드맵, 세계 주요 복권 비교, 번호 선택 게임이론 칼럼.',
    ogTitle: '로또 데이터 백과 & 심층 칼럼 | 로또그래',
    ogDescription: '로또 추첨 공정성, 조합론적 AC값 분석, 당첨 후 자산관리 로드맵 등 깊이 있는 데이터 아카이브.',
  },
  '/guide': {
    path: '/guide',
    title: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    description: '로또 판매 마감 시간, 온라인·오프라인 구매 비교, 등위별 당첨금 수령 장소(농협 본점) 및 1년 지급 시효 안내.',
    ogTitle: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    ogDescription: '초보자도 쉽게 따라하는 로또 6/45 구매 방법, 추첨 방송, 농협은행 수령 절차 및 분실·훼손 대처법.',
  },
  '/responsible-gaming': {
    path: '/responsible-gaming',
    title: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    description: '1회 10만 원 구매 한도, 복권기금 공익 사용처, 과몰입 자가진단 테스트 및 1336 무료 상담 안내.',
    ogTitle: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    ogDescription: '건강한 복권 소비 수칙과 복권기금의 사회적 역할, 도박 문제 전문 상담(1336) 정보를 안내합니다.',
  },
  '/about': {
    path: '/about',
    title: '로또그래 소개 및 운영 철학 | 로또그래',
    description: '유료 번호 사기를 배제하고 투명한 수학적 도구와 무료 로또 정보를 제공하는 독립 웹 플랫폼 로또그래를 소개합니다.',
    ogTitle: '로또그래 소개 및 운영 철학 | 로또그래',
    ogDescription: '완전 무료, 투명한 조합 알고리즘, 건전한 복권 문화를 지향하는 로또그래 플랫폼 소개 및 문의 안내.',
  },
  '/terms': {
    path: '/terms',
    title: '서비스 이용약관 | 로또그래',
    description: '로또그래 웹 플랫폼의 서비스 이용 조건, 당첨 비보장 면책 조항 및 이용자 권리·의무를 안내합니다.',
    ogTitle: '서비스 이용약관 | 로또그래',
    ogDescription: '로또그래 서비스 이용약관 및 건전한 복권 문화 준수 안내.',
  },
  '/privacy': {
    path: '/privacy',
    title: '개인정보처리방침 | 로또그래',
    description: '로또그래의 개인정보 수집 항목, 보유 기간, Google 애드센스 쿠키 정책 및 보호책임자 연락처를 안내합니다.',
    ogTitle: '개인정보처리방침 | 로또그래',
    ogDescription: '로또그래 개인정보처리방침 및 쿠키 설정 안내.',
  },
  '/my-numbers': {
    path: '/my-numbers',
    title: '내 번호 보관함 | 로또그래',
    description: '구글 로그인 후 저장한 로또 번호 조합을 회차별로 관리하는 개인 보관함입니다.',
    ogTitle: '내 번호 보관함 | 로또그래',
    ogDescription: '저장한 나만의 로또 번호 조합 관리 페이지.',
    noindex: true,
  },
};
