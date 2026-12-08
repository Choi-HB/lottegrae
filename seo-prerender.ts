import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';

interface StaticRouteSpec {
  route: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  bodyHtml: string;
}

const SITE_URL = 'https://lottograe.pages.dev';

const NAV_LINKS_HTML = `
<header style="border-bottom:1px solid #e5e7eb;padding:1rem;background:#ffffff;">
  <div style="max-width:64rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
    <a href="/" style="font-weight:800;font-size:1.25rem;color:#166534;text-decoration:none;">로또그래 (LottoGrae)</a>
    <nav aria-label="주 메뉴" style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.9rem;">
      <a href="/" style="color:#374151;text-decoration:none;">번호 생성</a>
      <a href="/tax-calculator" style="color:#374151;text-decoration:none;">당첨금 계산기</a>
      <a href="/statistics" style="color:#374151;text-decoration:none;">확률·통계</a>
      <a href="/columns" style="color:#374151;text-decoration:none;">심층 칼럼</a>
      <a href="/guide" style="color:#374151;text-decoration:none;">이용 가이드</a>
      <a href="/responsible-gaming" style="color:#374151;text-decoration:none;">건전 복권 문화</a>
      <a href="/about" style="color:#374151;text-decoration:none;">소개</a>
    </nav>
  </div>
</header>`;

const FOOTER_HTML = `
<footer style="border-top:1px solid #e5e7eb;padding:2rem 1rem;margin-top:3rem;background:#f9fafb;color:#4b5563;font-size:0.85rem;">
  <div style="max-width:64rem;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;">
    <div>
      <strong>로또그래 (LottoGrae)</strong> · 독립 무료 로또 6/45 정보 플랫폼 · 문의: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a>
    </div>
    <div style="display:flex;gap:1rem;">
      <a href="/terms">서비스 이용약관</a>
      <a href="/privacy">개인정보처리방침</a>
      <a href="/about">운영진 소개</a>
    </div>
  </div>
</footer>`;

const STATIC_ROUTES: StaticRouteSpec[] = [
  {
    route: '/',
    title: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    description: '로또그래 - 무료 로또 번호 생성, 조합 AC값 분석, 당첨금 계산기 및 통계 가이드를 제공합니다.',
    ogTitle: '로또그래 | 로또 번호 자동 생성 & 통계·당첨금 종합 가이드',
    ogDescription: '고정수·제외수 맞춤 번호 생성, 조합 AC값·합계 실시간 분석, 당첨금 계산기, 확률 통계 및 구매 가이드',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1 style="font-size:1.875rem;font-weight:800;margin-bottom:0.75rem;">로또 6/45 스마트 번호 생성 &amp; 조합 분석기</h1>
        <p>로또그래는 고정수·제외수 맞춤 추출 기능과 조합별 총합, 홀짝 비율, 고저 비율, AC값(산술적 복잡도) 실시간 정밀 진단 도구를 완전 무료로 제공합니다.</p>
        <section>
          <h2>1. 로또 6/45 조합론과 균형 분포의 원리</h2>
          <p>로또 추첨은 매 회차 독립시행으로 이루어지므로 모든 번호 조합의 1등 당첨 확률은 1/8,145,060으로 동일합니다. 그러나 전체 조합 공간을 통계 지표로 분류하면 번호 총합 100~170 구간이 약 70% 이상, 홀짝·고저 비율 2:4~4:2 구간이 약 80%, AC값 7~10 구간이 약 79%를 차지합니다.</p>
          <ul>
            <li><strong>번호 총합 (100~170):</strong> 6개 숫자의 합이 평균(138) 근처의 안정 구간에 분포하는지 진단합니다.</li>
            <li><strong>AC값 (7~10 권장):</strong> 6개 숫자 쌍이 이루는 서로 다른 차이 개수에서 5를 뺀 지표로, 등차수열 같은 인위적 규칙 배열을 걸러냅니다.</li>
            <li><strong>동시 당첨자 회피 전략:</strong> 1~31번 생일 번호 집중이나 용지 일렬 마킹을 피하면 1등 당첨 시 배당금 분할 위험을 낮출 수 있습니다.</li>
          </ul>
        </section>
        <section>
          <h2>2. 번호대별 공식 색상 구간 및 이론 비중</h2>
          <p>1~10번(노랑, 22.2%), 11~20번(파랑, 22.2%), 21~30번(빨강, 22.2%), 31~40번(회색, 22.2%), 41~45번(초록, 11.1%)의 5개 구간으로 구성됩니다.</p>
        </section>
        <section>
          <h2>3. 주요 무료 도구 및 데이터 리포트</h2>
          <ul>
            <li><a href="/tax-calculator">로또 당첨금 계산기</a> - 200만 원 이하 비과세, 3억 이하 22%, 3억 초과 33% 원천징수 및 공동구매 N명 분배액 계산</li>
            <li><a href="/statistics">확률 및 통계 분석</a> - 1등~5등 수학 공식, AC값 분포 차트, 1게임 기대값(EV) 시뮬레이터</li>
            <li><a href="/columns">로또 데이터 심층 칼럼</a> - 비너스 추첨기 공정성, AC값 수학, 당첨 후 세무·증여 로드맵, 글로벌 복권 비교</li>
            <li><a href="/guide">구매·수령 완벽 가이드</a> - 토요일 오후 8시 마감, 농협 본점 수령 절차, 지급 시효 1년 안내</li>
          </ul>
        </section>
      </main>`,
  },
  {
    route: '/tax-calculator',
    title: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    description: '2026년 최신 소득세법(200만 원 비과세, 22%/33% 누진세율) 반영 로또 실수령액 및 공동구매 분배 계산기입니다.',
    ogTitle: '로또 당첨금 계산기 (실수령액·공동구매) | 로또그래',
    ogDescription: '로또 당첨금 입력 시 소득세·지방소득세 원천징수 후 실제 통장 입금액과 1인당 분배액을 즉시 계산합니다.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>로또 당첨금 계산기</h1>
        <p>당첨금액 입력 시 소득세와 지방소득세를 원천징수한 최종 통장 입금액(실수령액)과 공동구매 인원별 1인당 분배액을 즉시 계산합니다.</p>
        <section>
          <h2>과세 구간별 세율 기준 (2023년 개정 소득세법 반영)</h2>
          <ul>
            <li><strong>200만 원 이하:</strong> 비과세 (0%) — 로또 3등 평균 당첨금(약 140~160만 원) 및 4·5등 전액 비과세</li>
            <li><strong>200만 원 초과 ~ 3억 원 이하:</strong> 기타소득세 20% + 지방소득세 2% = 합산 22%</li>
            <li><strong>3억 원 초과분:</strong> 기타소득세 30% + 지방소득세 3% = 합산 33% 누진세율 적용</li>
          </ul>
        </section>
        <section>
          <h2>무조건 분리과세 및 가족 증여세 주의사항</h2>
          <p>복권 당첨금은 소득세법상 무조건 분리과세 대상이므로 농협은행 원천징수로 납세가 종결되며 5월 종합소득세에 합산되지 않습니다. 단, 가족에게 무상으로 나누어줄 경우 배우자 6억 원, 성인 자녀 5천만 원(10년 합산) 한도를 초과하면 증여세가 부과됩니다.</p>
        </section>
      </main>`,
  },
  {
    route: '/statistics',
    title: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    description: '1/8,145,060 조합 공식, AC값 분포, 홀짝·합계 정규분포, 도박사의 오류, 기대수익률 시뮬레이터를 제공합니다.',
    ogTitle: '로또 6/45 확률·AC값·통계 심층 분석 | 로또그래',
    ogDescription: '로또 6/45 수학적 조합 공식과 역대 출현 패턴 분포, 기대값 시뮬레이터를 데이터 차트와 함께 확인하세요.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>로또 6/45 확률과 통계학의 과학적 진실</h1>
        <p>45개 숫자 중 6개를 선택하는 경우의 수 ₄₅C₆ = 8,145,060가지 조합 공식을 바탕으로 등위별 확률, 홀짝·총합 정규분포, AC값 분포 및 기대값을 분석합니다.</p>
        <section>
          <h2>등위별 수학적 당첨 확률</h2>
          <ul>
            <li>1등 (6개 일치): 1 / 8,145,060 (0.000012%)</li>
            <li>2등 (5개 + 보너스): 1 / 1,357,510 (0.000074%)</li>
            <li>3등 (5개 일치): 1 / 35,724 (0.0028%)</li>
            <li>4등 (4개 일치): 1 / 733 (0.136%)</li>
            <li>5등 (3개 일치): 1 / 45 (2.24%)</li>
          </ul>
        </section>
        <section>
          <h2>AC값(산술적 복잡도) 분포와 도박사의 오류</h2>
          <p>전체 814만 조합 중 AC 7~10 구간이 약 79%를 차지하며, 홀짝 비율 2:4~4:2가 약 80.8%를 점유합니다. 매 회차 추첨은 완벽한 독립시행이므로 과거 미출현 번호가 이번 주에 더 잘 나온다는 믿음(도박사의 오류)은 과학적 근거가 없습니다.</p>
        </section>
      </main>`,
  },
  {
    route: '/columns',
    title: '로또 데이터 백과 & 심층 칼럼 | 로또그래',
    description: '비너스 추첨기 원리, AC값 수학, 1등 수령·세무 로드맵, 세계 주요 복권 비교, 번호 선택 게임이론 칼럼.',
    ogTitle: '로또 데이터 백과 & 심층 칼럼 | 로또그래',
    ogDescription: '로또 추첨 공정성, 조합론적 AC값 분석, 당첨 후 자산관리 로드맵 등 깊이 있는 데이터 아카이브.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>로또그래 데이터 칼럼 아카이브</h1>
        <p>로또 추첨기의 물리적 공정성부터 조합론적 AC값 수학, 게임 이론, 1등 당첨 이후 세무·증여 실무 로드맵까지 심층 분석 리포트를 제공합니다.</p>
        <article>
          <h2>1. 로또 추첨기 "비너스(Venus)"의 물리적 원리와 공정성 검증 절차</h2>
          <p>프랑스 아카니스사의 에어 믹스 방식 추첨기는 압축 공기 와류로 45개 공을 혼합하며, 생방송 전 방청객과 경찰 입회 하에 공 무게·직경 전수 계측 및 봉인 절차를 거쳐 조작 불가능한 무작위성을 검증받습니다.</p>
        </article>
        <article>
          <h2>2. 로또 조합론의 핵심 지표 "AC값(산술적 복잡도)" 완벽 해부</h2>
          <p>선택한 6개 번호 쌍이 만드는 15개의 차이값 중 고유한 값의 개수에서 5를 뺀 값이 AC값(0~10)입니다. 전체 8,145,060개 조합의 약 79%가 AC 7~10 구간에 분포합니다.</p>
        </article>
        <article>
          <h2>3. 인기 패턴을 피해야 하는 진짜 이유: 1등 동시 당첨자와 기대 당첨금</h2>
          <p>1~31번 생일 번호 집중이나 OMR 용지 일렬·대각선 마킹은 수천~수만 명이 동시에 선택하기 때문에 당첨 시 1/N 분할로 인해 실수령액이 크게 줄어듭니다.</p>
        </article>
        <article>
          <h2>4. 로또 1등 당첨 후 수령부터 세무·증여·자산 배분까지 실전 로드맵</h2>
          <p>당첨 복권은 열 코팅을 피하고 뒷면에 자필 서명한 뒤 평일 은행 영업시간에 NH농협은행 서울 본점을 방문해 신분증과 함께 수령합니다. 원천징수영수증은 자금출처 소명을 위해 반드시 보관해야 합니다.</p>
        </article>
        <article>
          <h2>5. 세계 주요 복권 비교: 한국 로또 6/45 vs 미국 파워볼 vs 유로밀리언</h2>
          <p>한국 로또 6/45는 1게임 1,000원, 1등 확률 1/8,145,060으로 미국 파워볼(1/292,201,338) 대비 현실적인 확률과 최대 2회 이월 제한으로 건전성을 유지하고 있습니다.</p>
        </article>
      </main>`,
  },
  {
    route: '/guide',
    title: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    description: '로또 판매 마감 시간, 온라인·오프라인 구매 비교, 등위별 당첨금 수령 장소(농협 본점) 및 1년 지급 시효 안내.',
    ogTitle: '로또 6/45 구매·수령 완벽 가이드 | 로또그래',
    ogDescription: '초보자도 쉽게 따라하는 로또 6/45 구매 방법, 추첨 방송, 농협은행 수령 절차 및 분실·훼손 대처법.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>로또 6/45 구매 및 당첨금 수령 완벽 가이드</h1>
        <p>로또 6/45 기본 규칙, 토요일 판매 마감 시간, 등위별 당첨 조건, NH농협은행 수령 장소, 오프라인과 인터넷 구매 차이 및 복권 훼손 시 판독 기준을 안내합니다.</p>
        <section>
          <h2>판매 시간 및 추첨 방송</h2>
          <p>매일 오전 6시부터 밤 12시까지 판매하며, 추첨일인 토요일에는 오후 8시 00분에 판매가 마감됩니다. 추첨은 매주 토요일 오후 8시 35분경 MBC 생방송으로 진행됩니다.</p>
        </section>
        <section>
          <h2>등위별 당첨금 수령처 및 지급 기한</h2>
          <ul>
            <li><strong>1등:</strong> 서울 중구 충정로1가 NH농협은행 본점 방문 (복권 원본 + 신분증 필수)</li>
            <li><strong>2등·3등:</strong> 전국 NH농협은행 금융 지점 (지역농축협 제외)</li>
            <li><strong>4등·5등:</strong> 전국 복권 판매점 및 NH농협은행 지점</li>
            <li><strong>지급 기한:</strong> 지급 개시일로부터 1년 이내 미수령 시 복권기금 귀속</li>
          </ul>
        </section>
      </main>`,
  },
  {
    route: '/responsible-gaming',
    title: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    description: '1회 10만 원 구매 한도, 복권기금 공익 사용처, 과몰입 자가진단 테스트 및 1336 무료 상담 안내.',
    ogTitle: '건전 복권 문화 & 과몰입 예방 | 로또그래',
    ogDescription: '건강한 복권 소비 수칙과 복권기금의 사회적 역할, 도박 문제 전문 상담(1336) 정보를 안내합니다.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>건전한 복권 문화 및 과몰입 예방 가이드</h1>
        <p>1인 1회 10만 원 구매 한도 준수, 만 19세 미만 구매 금지, 빚을 내어 구매하지 않기 등 건전한 복권 소비 5대 수칙과 자가진단 체크리스트를 제공합니다.</p>
        <p>복권 1,000원 판매액 중 약 420원(42%)은 저소득층 주거 복지, 장학 사업, 문화·보훈 지원에 쓰이는 복권기금으로 적립됩니다. 과몰입 상담은 국번 없이 1336에서 24시간 무료로 가능합니다.</p>
      </main>`,
  },
  {
    route: '/about',
    title: '로또그래 소개 및 운영 철학 | 로또그래',
    description: '유료 번호 사기를 배제하고 투명한 수학적 도구와 무료 로또 정보를 제공하는 독립 웹 플랫폼 로또그래를 소개합니다.',
    ogTitle: '로또그래 소개 및 운영 철학 | 로또그래',
    ogDescription: '완전 무료, 투명한 조합 알고리즘, 건전한 복권 문화를 지향하는 로또그래 플랫폼 소개 및 문의 안내.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>더 스마트하고 건전한 복권 문화를 만듭니다</h1>
        <p>로또그래는 유료 당첨 보장 사이트의 과장 광고를 배제하고, 누구나 100% 무료로 사용할 수 있는 조합 생성기, AC값 분석기, 당첨금 계산기, 통계 리포트를 제공하는 독립 웹 플랫폼입니다.</p>
        <p>공식 문의 이메일: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a></p>
      </main>`,
  },
  {
    route: '/terms',
    title: '서비스 이용약관 | 로또그래',
    description: '로또그래 웹 플랫폼의 서비스 이용 조건, 당첨 비보장 면책 조항 및 이용자 권리·의무를 안내합니다.',
    ogTitle: '서비스 이용약관 | 로또그래',
    ogDescription: '로또그래 서비스 이용약관 및 건전한 복권 문화 준수 안내.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>서비스 이용약관</h1>
        <p>본 서비스가 제공하는 번호 생성 및 통계 분석 자료는 참고용 시뮬레이션이며 실제 복권 당첨을 보장하지 않습니다. 본 서비스는 동행복권(주)과 무관한 독립 무료 플랫폼입니다.</p>
      </main>`,
  },
  {
    route: '/privacy',
    title: '개인정보처리방침 | 로또그래',
    description: '로또그래의 개인정보 수집 항목, 보유 기간, Google 애드센스 쿠키 정책 및 보호책임자 연락처를 안내합니다.',
    ogTitle: '개인정보처리방침 | 로또그래',
    ogDescription: '로또그래 개인정보처리방침 및 쿠키 설정 안내.',
    bodyHtml: `
      <main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">
        <h1>개인정보처리방침</h1>
        <p>로또그래는 번호 저장 기능을 위한 최소한의 Google OAuth 정보만을 처리하며, 비회원도 모든 핵심 기능을 무료로 이용할 수 있습니다. Google 애드센스 광고 및 쿠키 거부 방법과 보호책임자 연락처(lottograe@gmail.com)를 안내합니다.</p>
      </main>`,
  },
];

function applyRouteMeta(templateHtml: string, spec: StaticRouteSpec): string {
  const canonicalUrl = `${SITE_URL}${spec.route === '/' ? '/' : spec.route}`;
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${spec.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${spec.description}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${spec.ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${spec.ogDescription}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${spec.ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${spec.ogDescription}" />`
  );

  const rootFallback = `<div id="root">${NAV_LINKS_HTML}${spec.bodyHtml}${FOOTER_HTML}</div>`;
  html = html.replace(/<div id="root">[\s\S]*<\/div>(?=\s*(?:<script|<\/body>))/, rootFallback);

  return html;
}

export function seoPrerenderPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'lottograe-seo-prerender',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const templateHtml = fs.readFileSync(indexPath, 'utf-8');

      for (const spec of STATIC_ROUTES) {
        const rendered = applyRouteMeta(templateHtml, spec);
        if (spec.route === '/') {
          fs.writeFileSync(indexPath, rendered, 'utf-8');
        } else {
          const cleanRoute = spec.route.replace(/^\/+/, '');
          const routeDir = path.join(distRoot, cleanRoute);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), rendered, 'utf-8');
        }
      }
    },
  };
}
