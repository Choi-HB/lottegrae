import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight, Calculator, Dices, BarChart3, BookOpen, ShieldCheck } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';
import { FAQ_CATEGORIES, ALL_FAQ } from '../lib/faqData';

const RELATED_TOOLS = [
  {
    to: '/',
    title: '로또 6/45 번호 생성 & 조합 분석기',
    desc: '고정수·제외수와 패턴 필터로 번호를 만들고 AC값·총합을 실시간 분석합니다.',
    icon: <Dices className="w-4 h-4" />,
  },
  {
    to: '/tax-calculator',
    title: '로또 당첨금 계산기 (실수령액)',
    desc: '22%/33% 세율을 반영한 실수령액과 공동구매 1인당 분배액을 계산합니다.',
    icon: <Calculator className="w-4 h-4" />,
  },
  {
    to: '/statistics',
    title: '확률·AC값·통계 심층 분석',
    desc: '1/8,145,060 조합 공식과 전체 조합 분포, 기대값 시뮬레이터를 확인합니다.',
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    to: '/guide',
    title: '로또 6/45 구매·수령 가이드',
    desc: '판매 마감 시간, 구매 한도, 등위별 수령처와 지급 기한을 안내합니다.',
    icon: <BookOpen className="w-4 h-4" />,
  },
];

export default function Faq() {
  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/faq" />

      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4 border border-emerald-200 dark:border-emerald-800">
          <HelpCircle className="w-4 h-4" />
          <span>로또 6/45 자주 묻는 질문 {ALL_FAQ.length}선</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또 6/45 자주 묻는 질문 (FAQ)
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          당첨 확률부터 AC값, 판매 마감 시간, 당첨금 세금(22%·33%), NH농협은행 본점 수령 절차, 건전한 복권 이용까지
          자주 묻는 질문 {ALL_FAQ.length}개를 정확한 수치와 함께 정리했습니다.
        </p>
      </div>

      {/* Category Jump Links */}
      <nav aria-label="FAQ 카테고리" className="flex flex-wrap justify-center gap-2 mb-8">
        {FAQ_CATEGORIES.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
          >
            {category.title} ({category.items.length})
          </a>
        ))}
      </nav>

      <div className="space-y-6 sm:space-y-8">
        {FAQ_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 overflow-hidden scroll-mt-20"
          >
            <header className="border-b border-gray-100 dark:border-gray-800 pb-3 mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {category.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">{category.description}</p>
            </header>
            <div className="space-y-3">
              {category.items.map((item, idx) => (
                <article
                  key={idx}
                  className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800"
                >
                  <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 mb-1.5 leading-snug">
                    Q. {item.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    A. {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* Related tools */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 overflow-hidden">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            질문이 해결되었다면 함께 이용해 보세요
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RELATED_TOOLS.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-sm transition-all group"
              >
                <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span className="text-emerald-700 dark:text-emerald-400">{tool.icon}</span>
                    {tool.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors shrink-0" />
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{tool.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 leading-normal mt-5">
            * 로또그래는 기획재정부 복권위원회 및 동행복권(주)과 무관한 독립 무료 정보 플랫폼입니다. 모든 조합과 통계는
            참고용 수학적 자료이며 실제 당첨을 보장하지 않습니다. 복권은 만 19세 이상만 구매할 수 있고 1회 10만 원 한도를
            지켜야 합니다.
          </p>
        </section>

        <AdBanner />
      </div>
    </div>
  );
}
