import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import {
  getRouteSeo,
  SITE_NAME,
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_ALT,
  SITE_LOCALE,
  canonicalUrl,
} from './src/lib/seoData';
import { HOME_FAQ, TAX_FAQ, GUIDE_FAQ, FAQ_CATEGORIES, ALL_FAQ, type FaqItem } from './src/lib/faqData';
import { buildRouteJsonLdDocument } from './src/lib/structuredData';
import { COLUMNS, columnPath, type ColumnArticle } from './src/data/columnsData';

interface StaticRouteSpec {
  route: string;
  bodyHtml: string;
  noindex?: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderFaqHtml(items: FaqItem[], headingTag: 'h3' | 'h4' = 'h3'): string {
  return items
    .map(
      (item) => `
      <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:0.75rem;padding:1rem 1.25rem;margin-bottom:0.75rem;">
        <${headingTag} style="margin:0 0 0.35rem;font-size:1rem;color:#1f2937;">Q. ${escapeHtml(item.question)}</${headingTag}>
        <p style="margin:0;color:#374151;">A. ${escapeHtml(item.answer)}</p>
      </div>`
    )
    .join('');
}

const NAV_LINKS_HTML = `
<header style="border-bottom:1px solid #e5e7eb;padding:1rem;background:#ffffff;">
  <div style="max-width:64rem;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
    <a href="/" style="font-weight:800;font-size:1.25rem;color:#166534;text-decoration:none;">로또그래 (LottoGrae)</a>
    <nav aria-label="주 메뉴" style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.9rem;">
      <a href="/" style="color:#374151;text-decoration:none;">번호 생성</a>
      <a href="/tax-calculator/" style="color:#374151;text-decoration:none;">당첨금 계산기</a>
      <a href="/statistics/" style="color:#374151;text-decoration:none;">확률·통계</a>
      <a href="/columns/" style="color:#374151;text-decoration:none;">심층 칼럼</a>
      <a href="/guide/" style="color:#374151;text-decoration:none;">이용 가이드</a>
      <a href="/faq/" style="color:#374151;text-decoration:none;">자주 묻는 질문</a>
      <a href="/responsible-gaming/" style="color:#374151;text-decoration:none;">건전 복권 문화</a>
      <a href="/about/" style="color:#374151;text-decoration:none;">소개</a>
    </nav>
  </div>
</header>`;

const FOOTER_HTML = `
<footer style="border-top:1px solid #e5e7eb;padding:2rem 1rem;margin-top:3rem;background:#f9fafb;color:#4b5563;font-size:0.85rem;">
  <div style="max-width:64rem;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;">
    <div>
      <strong>로또그래 (LottoGrae)</strong> · 독립 무료 로또 6/45 정보 플랫폼 · 문의: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:1rem;">
      <a href="/faq/">자주 묻는 질문</a>
      <a href="/terms/">서비스 이용약관</a>
      <a href="/privacy/">개인정보처리방침</a>
      <a href="/about/">운영진 소개</a>
    </div>
  </div>
</footer>`;

const MAIN_OPEN = `<main style="max-width:56rem;margin:0 auto;padding:2rem 1rem;line-height:1.7;color:#1f2937;">`;
const MAIN_CLOSE = `</main>`;

function renderArticleSectionsHtml(article: ColumnArticle): string {
  return article.sections
    .map(
      (section) => `
        <section>
          <h2>${escapeHtml(section.heading)}</h2>
          ${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n          ')}
          ${
            section.bullets && section.bullets.length > 0
              ? `<ul>${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>`
              : ''
          }
        </section>`
    )
    .join('');
}

function renderColumnArticleBody(article: ColumnArticle): string {
  const sameCategory = COLUMNS.filter((item) => item.slug !== article.slug && item.category === article.category);
  const otherArticles = COLUMNS.filter((item) => item.slug !== article.slug && item.category !== article.category);
  const related = [...sameCategory, ...otherArticles].slice(0, 3);

  return `
${MAIN_OPEN}
        <nav aria-label="breadcrumb" style="font-size:0.85rem;color:#6b7280;margin-bottom:1rem;">
          <a href="/">홈</a> &gt; <a href="/columns/">심층 칼럼</a> &gt; <span>${escapeHtml(article.category)}</span>
        </nav>
        <article>
          <p style="font-size:0.85rem;color:#166534;font-weight:700;margin:0 0 0.5rem;">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)} · 최종 검수 ${escapeHtml(article.updatedAt)}</p>
          <h1 style="font-size:2rem;line-height:1.3;margin:0 0 0.75rem;">${escapeHtml(article.title)}</h1>
          <p style="font-size:1.05rem;color:#4b5563;margin:0 0 1.5rem;">${escapeHtml(article.subtitle)}</p>
          <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:0.75rem;padding:1rem 1.25rem;margin-bottom:1.5rem;">
            <strong style="display:block;margin-bottom:0.35rem;">핵심 요약</strong>
            <p style="margin:0;">${escapeHtml(article.summary)}</p>
          </div>
          ${renderArticleSectionsHtml(article)}
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:0.75rem;padding:1rem 1.25rem;margin-top:1.5rem;">
            <strong>로또그래 핵심 인사이트:</strong> ${escapeHtml(article.takeaway)}
          </div>
          <p style="font-size:0.85rem;color:#6b7280;margin-top:1rem;">* 이 칼럼은 참고용 정보이며 당첨을 보장하지 않습니다. 모든 조합의 1등 확률은 1/8,145,060으로 동일합니다.</p>
        </article>
        <section style="margin-top:2rem;">
          <h2>함께 읽으면 좋은 칼럼</h2>
          <ul>
            ${related.map((item) => `<li><a href="${columnPath(item.slug)}/">${escapeHtml(item.title)}</a> — ${escapeHtml(item.subtitle)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section style="margin-top:1.5rem;">
          <h2>로또그래 무료 도구</h2>
          <ul>
            <li><a href="/">로또 6/45 번호 생성 &amp; 조합 분석기</a></li>
            <li><a href="/tax-calculator/">로또 당첨금 계산기 (실수령액·공동구매)</a></li>
            <li><a href="/statistics/">확률·AC값·통계 심층 분석</a></li>
            <li><a href="/columns/">심층 칼럼 15편 전체 보기</a></li>
          </ul>
        </section>
${MAIN_CLOSE}`;
}

function renderColumnsArchiveBody(): string {
  return `
${MAIN_OPEN}
        <h1>로또그래 데이터 칼럼 아카이브 (${COLUMNS.length}편)</h1>
        <p>로또 추첨기의 물리적 공정성부터 조합론적 AC값 수학, 게임 이론, 연금복권 720+ 비교, 세무·증여·수령 실무, 소비자 보호까지 검증된 심층 리포트 ${COLUMNS.length}편을 개별 URL로 제공합니다.</p>
        <section>
          <h2>전체 칼럼 목록</h2>
          ${COLUMNS.map(
            (article, index) => `
          <article>
            <h3><a href="${columnPath(article.slug)}/">${index + 1}. ${escapeHtml(article.title)}</a></h3>
            <p><strong>${escapeHtml(article.category)}</strong> · ${escapeHtml(article.readTime)} · 최종 검수 ${escapeHtml(article.updatedAt)}</p>
            <p>${escapeHtml(article.subtitle)}</p>
            <p>${escapeHtml(article.summary)}</p>
            <p><strong>다루는 내용:</strong> ${article.sections.map((section) => escapeHtml(section.heading)).join(' / ')}</p>
            <p><a href="${columnPath(article.slug)}/">전체 칼럼 읽기 →</a></p>
          </article>`
          ).join('')}
        </section>
${MAIN_CLOSE}`;
}

const STATIC_ROUTES: StaticRouteSpec[] = [
  {
    route: '/',
    bodyHtml: `
${MAIN_OPEN}
        <h1 style="font-size:1.875rem;font-weight:800;margin-bottom:0.75rem;">로또 6/45 번호 생성 &amp; 조합 분석기</h1>
        <p>로또그래는 고정수·제외수 맞춤 추출 기능과 조합별 총합, 홀짝 비율, 고저 비율, AC값(산술적 복잡도) 실시간 정밀 진단 도구를 완전 무료로 제공합니다.</p>
        <section>
          <h2>1. 로또 6/45 조합론과 균형 분포의 원리</h2>
          <p>로또 추첨은 매 회차 독립시행으로 이루어지므로 모든 번호 조합의 1등 당첨 확률은 1/8,145,060으로 동일합니다. 그러나 전체 8,145,060개 조합 공간을 통계 지표로 분류하면 번호 총합 100~170 구간이 약 75.5%, 홀짝·고저 비율 2:4~4:2 구간이 각각 약 81.3%, AC값 7~10 구간이 정확히 85.24%(6,943,080개)를 차지합니다.</p>
          <ul>
            <li><strong>번호 총합 (100~170):</strong> 6개 숫자의 합이 평균(138) 근처의 안정 구간에 분포하는지 진단합니다.</li>
            <li><strong>AC값 (7~10 권장):</strong> 6개 숫자 쌍(15쌍)이 이루는 서로 다른 차이 개수에서 5를 뺀 지표로, 등차수열 같은 인위적 규칙 배열을 걸러냅니다.</li>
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
            <li><a href="/tax-calculator/">로또 당첨금 계산기</a> - 200만 원 이하 비과세, 3억 원 이하 22%, 3억 원 초과분 33% 원천징수 및 공동구매 N명 분배액 계산</li>
            <li><a href="/statistics/">확률 및 통계 분석</a> - 1등~5등 수학 공식, 전체 조합의 AC값·합계·홀짝 분포 차트, 1게임 기대값(EV) 시뮬레이터</li>
            <li><a href="/columns/">로또 데이터 심층 칼럼 15편</a> - 비너스 추첨기 공정성, AC값 수학, 연금복권 720+ 비교, 세금·증여, 1등 수령, 예측 사기 예방</li>
            <li><a href="/guide/">구매·수령 완벽 가이드</a> - 토요일 오후 8시 마감, 농협 본점 수령 절차, 지급 시효 1년 안내</li>
            <li><a href="/faq/">자주 묻는 질문 (FAQ ${ALL_FAQ.length}선)</a> - 당첨 확률, 세금, 구매·수령 절차, 건전한 이용에 대한 답변</li>
          </ul>
        </section>
        <section>
          <h2>4. 심층 칼럼 ${COLUMNS.length}편 바로가기</h2>
          <ul>
            ${COLUMNS.map((article) => `<li><a href="${columnPath(article.slug)}/">${escapeHtml(article.title)}</a> — ${escapeHtml(article.subtitle)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>5. 자주 묻는 질문 (FAQ)</h2>
          ${renderFaqHtml(HOME_FAQ, 'h3')}
        </section>
        <p style="font-size:0.85rem;color:#6b7280;">* 본 서비스는 기획재정부 복권위원회 및 동행복권(주)과 무관한 독립 무료 정보 플랫폼이며, 생성 결과와 통계는 참고 자료로 실제 당첨을 보장하지 않습니다.</p>
${MAIN_CLOSE}`,
  },
  {
    route: '/tax-calculator',
    bodyHtml: `
${MAIN_OPEN}
        <h1>로또 당첨금 계산기 (실수령액·공동구매)</h1>
        <p>로또 당첨금액을 입력하면 소득세와 지방소득세를 원천징수한 최종 통장 입금액(실수령액)과 공동구매 인원별 1인당 분배액을 즉시 계산합니다.</p>
        <section>
          <h2>과세 구간별 세율 기준 (2023년 개정 소득세법 반영)</h2>
          <ul>
            <li><strong>200만 원 이하:</strong> 비과세 (0%) — 로또 4·5등 전액 및 통상 120~160만 원 수준인 3등 대부분 비과세</li>
            <li><strong>200만 원 초과 ~ 3억 원 이하:</strong> 기타소득세 20% + 지방소득세 2% = 합산 22% (200만 원을 초과하면 당첨금 전액에 적용)</li>
            <li><strong>3억 원 초과분:</strong> 기타소득세 30% + 지방소득세 3% = 합산 33% 누진세율 (3억 원까지는 22%)</li>
          </ul>
        </section>
        <section>
          <h2>당첨금 구간별 실수령액 계산 예시</h2>
          <ul>
            <li>2억 원: 세금 4,400만 원 → 실수령액 1억 5,600만 원</li>
            <li>3억 원: 세금 6,600만 원 → 실수령액 2억 3,400만 원</li>
            <li>5억 원: 세금 1억 3,200만 원(3억 원×22% + 2억 원×33%) → 실수령액 3억 6,800만 원</li>
            <li>20억 원: 세금 6억 2,700만 원(3억 원×22% + 17억 원×33%) → 실수령액 13억 7,300만 원</li>
          </ul>
        </section>
        <section>
          <h2>무조건 분리과세 및 가족 증여세 주의사항</h2>
          <p>복권 당첨금은 소득세법상 무조건 분리과세 대상이므로 농협은행 원천징수로 납세가 종결되며 5월 종합소득세에 합산되지 않습니다. 단, 가족에게 무상으로 나누어줄 경우 배우자 6억 원, 성인 자녀·부모 5천만 원(10년 합산) 한도를 초과하면 증여세가 부과됩니다.</p>
        </section>
        <section>
          <h2>자주 묻는 질문 (세금·증여세)</h2>
          ${renderFaqHtml(TAX_FAQ, 'h3')}
        </section>
        <p><a href="/">로또 번호 생성기로 돌아가기</a> · <a href="/faq/">전체 자주 묻는 질문 보기</a></p>
${MAIN_CLOSE}`,
  },
  {
    route: '/statistics',
    bodyHtml: `
${MAIN_OPEN}
        <h1>로또 6/45 확률과 통계학의 과학적 진실</h1>
        <p>45개 숫자 중 6개를 선택하는 경우의 수 ₄₅C₆ = 8,145,060가지 조합 공식을 바탕으로 등위별 확률, 홀짝·총합 정규분포, AC값 분포 및 기대값을 분석합니다.</p>
        <section>
          <h2>등위별 수학적 당첨 확률</h2>
          <ul>
            <li>1등 (6개 일치): 1 / 8,145,060 (0.000012%)</li>
            <li>2등 (5개 + 보너스): 1 / 1,357,510 (0.000074%)</li>
            <li>3등 (5개 일치): 1 / 35,724 (0.0028%)</li>
            <li>4등 (4개 일치): 1 / 733 (0.136%) — 고정 50,000원</li>
            <li>5등 (3개 일치): 1 / 45 (2.24%) — 고정 5,000원</li>
            <li>전체 당첨 확률 합계: 194,130조합 / 약 1/42 (약 2.38%)</li>
          </ul>
        </section>
        <section>
          <h2>전체 8,145,060개 조합 기준 정확한 조합 분포</h2>
          <ul>
            <li>6개 번호 총합 100~170 구간: 약 75.5%</li>
            <li>홀수:짝수 비율 2:4~4:2 구간: 약 81.3%</li>
            <li>저번호(1~22):고번호(23~45) 비율 2:4~4:2 구간: 약 81.3%</li>
            <li>AC값 7~10 구간: 정확히 85.24% (8,145,060개 중 6,943,080개, AC 8이 약 32.85%로 최다)</li>
            <li>AC값 분포: AC 0~4 1.70%, AC 5 2.95%, AC 6 10.11%, AC 7 14.10%, AC 8 32.85%, AC 9 19.76%, AC 10 18.54%</li>
            <li>번호 합계 구간 분포: ~80 2.67%, 81~100 8.16%, 101~120 17.58%, 121~140 24.83%, 141~160 23.65%, 161~180 15.13%, 181~200 6.26%, 201~ 1.72%</li>
          </ul>
        </section>
        <section>
          <h2>AC값 계산 예시로 쉽게 이해하기</h2>
          <p>AC값(산술적 복잡도)은 6개 번호가 만드는 15개 쌍의 서로 다른 차이값 개수(D)에서 5를 뺀 값(0~10)입니다. 6개 번호 중 2개를 고르는 방법은 5+4+3+2+1=15쌍(6C2=15)입니다. 가장 큰 번호에서 나머지 5개 번호를 각각 뺀 값만 봐도 서로 다른 5개의 차이가 항상 생기므로 D는 5 이상이고, 따라서 5를 빼면 최소 0에서 시작해 15쌍의 차이가 모두 다를 때 15−5=10이 최댓값이 됩니다.</p>
          <ul>
            <li><strong>AC = 0 예시 (1, 2, 3, 4, 5, 6):</strong> 15개 차이값이 1, 2, 3, 4, 5 다섯 종류뿐입니다(D=5). 5−5=0.</li>
            <li><strong>AC = 10 예시 (1, 3, 7, 12, 20, 35):</strong> 15개 차이값 2, 6, 11, 19, 34, 4, 9, 17, 32, 5, 13, 28, 8, 23, 15가 모두 서로 다릅니다(D=15). 15−5=10.</li>
            <li><strong>전체 조합 분포:</strong> 8,145,060개 조합 중 AC 7~10 구간은 정확히 85.24%(6,943,080개)이며 AC 8이 약 32.85%로 가장 많습니다.</li>
            <li><strong>주의:</strong> AC값은 번호가 얼마나 고르게 퍼져 있는지 보여주는 구조적 산개 지표일 뿐, 당첨 확률을 높이거나 당첨을 보장하는 지표가 아닙니다. 모든 조합의 1등 확률은 1/8,145,060으로 같습니다.</li>
          </ul>
        </section>
        <section>
          <h2>AC값(산술적 복잡도)과 도박사의 오류</h2>
          <p>전체 814만 조합 중 AC 7~10 구간이 정확히 85.24%(6,943,080개)를 차지하며, 홀짝 비율 2:4~4:2가 약 81.3%를 점유합니다. 매 회차 추첨은 완벽한 독립시행이므로 과거 미출현 번호가 이번 주에 더 잘 나온다는 믿음(도박사의 오류)은 과학적 근거가 없습니다.</p>
        </section>
        <p><a href="/faq/">로또 확률·통계 자주 묻는 질문 보기</a> · <a href="/">번호 생성기</a></p>
${MAIN_CLOSE}`,
  },
  {
    route: '/columns',
    bodyHtml: renderColumnsArchiveBody(),
  },
  {
    route: '/guide',
    bodyHtml: `
${MAIN_OPEN}
        <h1>로또 6/45 구매 및 당첨금 수령 완벽 가이드</h1>
        <p>로또 6/45 기본 규칙, 토요일 판매 마감 시간, 등위별 당첨 조건, NH농협은행 수령 장소, 오프라인과 인터넷 구매 차이 및 복권 훼손 시 판독 기준을 안내합니다.</p>
        <section>
          <h2>1. 로또 6/45 기본 규칙 및 참여 방법</h2>
          <p>1부터 45까지의 숫자 중 6개를 맞히는 복권으로 1게임 1,000원이며, 한 장의 용지에 최대 5게임(5,000원)을 마킹할 수 있습니다. 자동, 수동, 반자동(1~5개 번호 직접 선택 + 나머지 자동) 방식이 있습니다.</p>
        </section>
        <section>
          <h2>2. 판매 시간 및 추첨 방송</h2>
          <p>일요일부터 금요일까지는 매일 오전 6시부터 밤 12시까지 판매하며, 추첨일인 토요일에는 오전 6시부터 오후 8시 00분에 판매가 마감됩니다. 추첨은 매주 토요일 오후 8시 35분경 MBC 생방송으로 진행됩니다.</p>
        </section>
        <section>
          <h2>3. 등위별 당첨 조건 및 평균 당첨금</h2>
          <ul>
            <li>1등 (6개 일치): 1~3등 배분액의 75% — 평균 약 15억~30억 원</li>
            <li>2등 (5개 + 보너스): 12.5% — 평균 약 4,000만~7,000만 원</li>
            <li>3등 (5개 일치): 12.5% — 평균 약 120만~160만 원 (비과세)</li>
            <li>4등 (4개 일치): 고정 50,000원 (비과세)</li>
            <li>5등 (3개 일치): 고정 5,000원 (비과세)</li>
          </ul>
        </section>
        <section>
          <h2>4. 등위별 당첨금 수령처 및 지급 기한</h2>
          <ul>
            <li><strong>1등:</strong> 서울 중구 충정로1가 NH농협은행 본점 방문 (복권 원본 + 신분증 필수)</li>
            <li><strong>2등·3등:</strong> 전국 NH농협은행 금융 지점 (지역농축협 제외)</li>
            <li><strong>4등·5등:</strong> 전국 복권 판매점 및 NH농협은행 지점</li>
            <li><strong>지급 기한:</strong> 지급 개시일로부터 1년 이내 미수령 시 복권기금 귀속</li>
          </ul>
        </section>
        <section>
          <h2>5. 구매 한도 및 온라인·오프라인 비교</h2>
          <p>오프라인 복권 판매점은 1인 1회 최대 10만 원(현금 결제), 동행복권 공식 인터넷 판매 사이트는 1회차당 1인 5,000원까지 구매할 수 있습니다. 만 19세 미만 청소년에게는 복권을 판매하지 않습니다.</p>
        </section>
        <section>
          <h2>6. 자주 묻는 질문 (구매·수령)</h2>
          ${renderFaqHtml(GUIDE_FAQ, 'h3')}
        </section>
        <p><a href="/faq/">전체 자주 묻는 질문 보기</a> · <a href="/tax-calculator/">당첨금 계산기</a></p>
${MAIN_CLOSE}`,
  },
  {
    route: '/faq',
    bodyHtml: `
${MAIN_OPEN}
        <h1>로또 6/45 자주 묻는 질문 (FAQ ${ALL_FAQ.length}선)</h1>
        <p>로또 6/45의 당첨 확률, AC값, 판매 마감 시간, 당첨금 세금(200만 원 이하 비과세·22%·33%), NH농협은행 본점 수령 절차, 건전한 복권 이용까지 자주 묻는 질문 ${ALL_FAQ.length}개를 정확한 수치와 함께 정리했습니다.</p>
        ${FAQ_CATEGORIES.map(
          (category) => `
        <section id="${category.id}">
          <h2>${escapeHtml(category.title)} (${category.items.length})</h2>
          <p>${escapeHtml(category.description)}</p>
          ${category.items
            .map(
              (item) => `
          <article>
            <h3>Q. ${escapeHtml(item.question)}</h3>
            <p>A. ${escapeHtml(item.answer)}</p>
          </article>`
            )
            .join('')}
        </section>`
        ).join('')}
        <section>
          <h2>함께 이용해 보세요</h2>
          <ul>
            <li><a href="/">로또 6/45 번호 생성 &amp; 조합 분석기</a></li>
            <li><a href="/tax-calculator/">로또 당첨금 계산기 (실수령액·공동구매)</a></li>
            <li><a href="/statistics/">확률·AC값·통계 심층 분석</a></li>
            <li><a href="/guide/">로또 6/45 구매·수령 가이드</a></li>
          </ul>
        </section>
${MAIN_CLOSE}`,
  },
  {
    route: '/responsible-gaming',
    bodyHtml: `
${MAIN_OPEN}
        <h1>건전한 복권 문화 및 과몰입 예방 가이드</h1>
        <p>1인 1회 10만 원 구매 한도 준수, 만 19세 미만 구매 금지, 빚을 내어 구매하지 않기 등 건전한 복권 소비 5대 수칙과 자가진단 체크리스트를 제공합니다.</p>
        <section>
          <h2>건전한 복권 구매 5대 수칙</h2>
          <ol>
            <li>1인 1회 10만 원 구매 한도 준수</li>
            <li>만 19세 미만 청소년 구매 절대 불가</li>
            <li>생활비가 아닌 소소한 여가 비용으로만 즐기기</li>
            <li>빚을 내어 복권을 구매하는 행위 금지</li>
            <li>당첨 실패를 만회하기 위해 연속 구매하지 않기</li>
          </ol>
        </section>
        <section>
          <h2>복권기금의 사회공헌</h2>
          <p>복권 1,000원 판매액 중 436원(43.6%)은 저소득층 주거 복지, 장학 사업, 문화·보훈 지원에 쓰이는 복권기금으로 적립됩니다. 과몰입 상담은 국번 없이 1336에서 365일 24시간 무료로 가능합니다.</p>
        </section>
        <section>
          <h2>과몰입 자가진단 체크리스트</h2>
          <ol>
            <li>복권을 구매하기 위해 계획했던 금액보다 더 많은 돈을 쓴 적이 있습니까?</li>
            <li>잃은 돈을 만회하기 위해 다음 날 곧바로 다시 복권을 구매한 적이 있습니까?</li>
            <li>복권 구매 금액이나 빈도에 대해 가족이나 지인에게 거짓말을 한 적이 있습니까?</li>
            <li>복권을 사지 못하면 초조하거나 불안하고 집중하기 어렵습니까?</li>
            <li>복권 구매 비용 때문에 생활비, 공과금 지출에 곤란을 겪은 적이 있습니까?</li>
          </ol>
          <p>2개 이상 해당된다면 복권 구매를 일시 중단하고 전문가의 도움을 받으시길 권장합니다.</p>
        </section>
${MAIN_CLOSE}`,
  },
  {
    route: '/about',
    bodyHtml: `
${MAIN_OPEN}
        <h1>더 스마트하고 건전한 복권 문화를 만듭니다</h1>
        <p>로또그래는 유료 당첨 보장 사이트의 과장 광고를 배제하고, 누구나 100% 무료로 사용할 수 있는 조합 생성기, AC값 분석기, 당첨금 계산기, 통계 리포트를 제공하는 독립 웹 플랫폼입니다.</p>
        <section>
          <h2>로또그래가 제공하는 주요 서비스</h2>
          <ul>
            <li>스마트 번호 자동 생성 엔진: 고정수·제외수, 홀짝 균형(2:4~4:2), 합계 구간(100~170), 연속 번호 필터</li>
            <li>로또 당첨금 계산기(실수령액): 200만 원 이하 비과세, 3억 원 이하 22%, 3억 원 초과분 33% 반영</li>
            <li>수학적 확률 및 통계 심층 리포트: 1/8,145,060 조합 공식, 전체 조합 분포, 기대값 시뮬레이터</li>
            <li>클라우드 번호 보관함: Google 로그인으로 저장한 번호를 PC·모바일에서 확인</li>
          </ul>
        </section>
        <section>
          <h2>운영 원칙</h2>
          <p>완전 무료, 투명한 알고리즘, 건전한 여가 지향. 로또그래는 기획재정부 복권위원회 및 동행복권(주)과 무관한 독립 웹 플랫폼이며 당첨을 보장하지 않습니다.</p>
        </section>
        <p>공식 문의 이메일: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a></p>
${MAIN_CLOSE}`,
  },
  {
    route: '/terms',
    bodyHtml: `
${MAIN_OPEN}
        <h1>서비스 이용약관</h1>
        <p>본 이용약관은 로또그래(이하 "서비스")가 제공하는 모든 기능 및 정보 제공 서비스의 이용조건 및 절차, 이용자와 서비스 제공자 간의 권리·의무 및 책임사항을 규정합니다.</p>
        <section>
          <h2>제1조 (목적 및 서비스의 정의)</h2>
          <p>로또그래는 로또 6/45 복권에 관심 있는 사용자에게 무작위 번호 추출, 고정수/제외수 필터링, 통계 분석 정보, 당첨금 세금 계산기, 구매·수령 가이드 등의 기능을 완전 무료로 제공하는 웹 플랫폼입니다.</p>
        </section>
        <section>
          <h2>제2조 (면책 조항 및 책임의 한계)</h2>
          <p>본 서비스가 제공하는 번호 생성 결과, 통계 분석 리포트, 확률 계산치는 참고용 시뮬레이션이며 실제 복권 당첨을 보장하지 않습니다. 본 서비스는 기획재정부 복권위원회 및 동행복권(주)과 무관한 독립 웹사이트입니다.</p>
        </section>
        <section>
          <h2>제3조 (건전한 복권 문화 준수)</h2>
          <p>이용자는 1회 구매 한도(10만 원)를 준수해야 하며, 만 19세 미만 청소년의 복권 구매는 법률에 의해 금지되어 있습니다.</p>
        </section>
        <p>문의: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a></p>
${MAIN_CLOSE}`,
  },
  {
    route: '/privacy',
    bodyHtml: `
${MAIN_OPEN}
        <h1>개인정보처리방침</h1>
        <p>로또그래는 이용자의 개인정보를 소중히 여기며, 「개인정보 보호법」 및 관계 법령을 준수합니다.</p>
        <section>
          <h2>1. 수집하는 개인정보 항목</h2>
          <p>Google OAuth 2.0 소셜 로그인 시 고유 사용자 식별자(UID), Google 계정 이메일, 표시 닉네임, 프로필 이미지 URL만 처리합니다. 로그인하지 않아도 번호 생성, 필터링, 통계 분석, 세금 계산기 등 모든 기본 기능을 무료로 이용할 수 있습니다.</p>
        </section>
        <section>
          <h2>2. Google 애드센스(AdSense) 및 쿠키 정책</h2>
          <p>본 서비스는 Google AdSense 광고를 게재하며, Google을 포함한 제3자 공급업체는 사용자의 이전 방문 기록을 기반으로 맞춤형 광고를 제공하기 위해 쿠키를 사용할 수 있습니다. <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google 광고 설정</a>에서 맞춤설정 광고를 중지하거나, 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다.</p>
        </section>
        <section>
          <h2>3. 개인정보 보호책임자 및 문의처</h2>
          <p>서비스명: 로또그래 (LottoGrae) · 운영자: 로또그래 운영팀 · 공식 문의 이메일: <a href="mailto:lottograe@gmail.com">lottograe@gmail.com</a> · 시행일자: 2025년 1월 1일 (최신 개정: 2026년)</p>
        </section>
${MAIN_CLOSE}`,
  },
  {
    route: '/my-numbers',
    noindex: true,
    bodyHtml: `
${MAIN_OPEN}
        <h1>내 번호 보관함</h1>
        <p>Google 계정으로 로그인하면 저장한 로또 번호 조합을 클라우드에 보관하고 PC·모바일에서 확인할 수 있습니다.</p>
${MAIN_CLOSE}`,
  },
];

const COLUMN_ROUTES: StaticRouteSpec[] = COLUMNS.map((article) => ({
  route: columnPath(article.slug),
  bodyHtml: renderColumnArticleBody(article),
}));

function upsertHeadTag(html: string, pattern: RegExp, tag: string): string {
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function applyRouteMeta(templateHtml: string, spec: StaticRouteSpec): string {
  const meta = getRouteSeo(spec.route);
  const url = canonicalUrl(spec.route);
  const robotsContent = spec.noindex || meta.noindex ? 'noindex, nofollow' : 'index, follow';
  const descriptionTag = `<meta name="description" content="${escapeHtml(meta.description)}" />`;
  const keywordsTag = `<meta name="keywords" content="${escapeHtml(meta.keywords || DEFAULT_KEYWORDS)}" />`;
  const robotsTag = `<meta name="robots" content="${robotsContent}" />`;
  const canonicalTag = `<link rel="canonical" href="${url}" />`;
  const ogTitleTag = `<meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`;
  const ogDescriptionTag = `<meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`;
  const ogUrlTag = `<meta property="og:url" content="${url}" />`;
  const ogImageTag = `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`;
  const ogImageAltTag = `<meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`;
  const ogImageWidthTag = `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`;
  const ogImageHeightTag = `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`;
  const ogSiteNameTag = `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`;
  const ogLocaleTag = `<meta property="og:locale" content="${SITE_LOCALE}" />`;
  const ogTypeTag = `<meta property="og:type" content="website" />`;
  const twitterCardTag = `<meta name="twitter:card" content="summary_large_image" />`;
  const twitterTitleTag = `<meta name="twitter:title" content="${escapeHtml(meta.ogTitle)}" />`;
  const twitterDescriptionTag = `<meta name="twitter:description" content="${escapeHtml(meta.ogDescription)}" />`;
  const twitterImageTag = `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`;
  const twitterImageAltTag = `<meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`;

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(meta.title)}</title>`);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']description["'][^>]*>/i, descriptionTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']keywords["'][^>]*>/i, keywordsTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']robots["'][^>]*>/i, robotsTag);
  html = upsertHeadTag(html, /<link\b[^>]*\brel=["']canonical["'][^>]*>/i, canonicalTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:type["'][^>]*>/i, ogTypeTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:site_name["'][^>]*>/i, ogSiteNameTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:locale["'][^>]*>/i, ogLocaleTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:title["'][^>]*>/i, ogTitleTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:description["'][^>]*>/i, ogDescriptionTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:url["'][^>]*>/i, ogUrlTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:image["'][^>]*>/i, ogImageTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:image:alt["'][^>]*>/i, ogImageAltTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:image:width["'][^>]*>/i, ogImageWidthTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bproperty=["']og:image:height["'][^>]*>/i, ogImageHeightTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:card["'][^>]*>/i, twitterCardTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:title["'][^>]*>/i, twitterTitleTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:description["'][^>]*>/i, twitterDescriptionTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:image["'][^>]*>/i, twitterImageTag);
  html = upsertHeadTag(html, /<meta\b[^>]*\bname=["']twitter:image:alt["'][^>]*>/i, twitterImageAltTag);

  // 경로별 JSON-LD(WebPage·BreadcrumbList·FAQPage 등) 재삽입
  html = html.replace(/\s*<script\b[^>]*\bid=["']route-jsonld["'][^>]*>[\s\S]*?<\/script>/gi, '');
  const routeLdJson = JSON.stringify(buildRouteJsonLdDocument(spec.route)).replace(/</g, '\\u003c');
  const routeLdScript = `<script type="application/ld+json" id="route-jsonld" data-seo-route="true">${routeLdJson}</script>`;
  html = html.replace('</head>', () => `    ${routeLdScript}\n  </head>`);

  // 검색엔진·AI 크롤러가 JavaScript 없이도 읽을 수 있는 정적 HTML 본문
  const rootFallback = `<div id="root">${NAV_LINKS_HTML}${spec.bodyHtml}${FOOTER_HTML}</div>`;
  html = html.replace(
    /<div id="root">[\s\S]*<\/div>(?=\s*(?:<script|<\/body>))/,
    () => rootFallback
  );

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

      for (const spec of [...STATIC_ROUTES, ...COLUMN_ROUTES]) {
        const rendered = applyRouteMeta(templateHtml, spec);
        if (spec.route === '/') {
          fs.writeFileSync(indexPath, rendered, 'utf-8');
        } else {
          const cleanRoute = spec.route.replace(/^\/+/, '').replace(/\/+$/, '');
          const routeDir = path.join(distRoot, cleanRoute);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.writeFileSync(path.join(routeDir, 'index.html'), rendered, 'utf-8');
        }
      }
    },
  };
}
