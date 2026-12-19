import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  BookOpenCheck,
  Clock,
  Tag,
  ChevronRight,
  Sparkles,
  Scale,
  Landmark,
  Globe2,
  Brain,
  Calculator,
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  Smartphone,
  FileText,
  CheckCircle2,
} from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';
import {
  COLUMNS,
  COLUMN_CATEGORIES,
  getColumnBySlug,
  type ColumnArticle,
  type ColumnIcon,
} from '../data/columnsData';

function ArticleIcon({ icon, className = 'w-5 h-5' }: { icon: ColumnIcon; className?: string }) {
  switch (icon) {
    case 'scale':
      return <Scale className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'globe':
      return <Globe2 className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'alert':
      return <AlertTriangle className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'file':
      return <FileText className={className} />;
    case 'clock':
      return <Clock className={className} />;
    default:
      return <BookOpenCheck className={className} />;
  }
}

function ColumnsArchive() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const categories = ['전체', ...COLUMN_CATEGORIES];
  const filteredArticles =
    selectedCategory === '전체' ? COLUMNS : COLUMNS.filter((article) => article.category === selectedCategory);

  return (
    <div className="w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/columns" />

      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-xs font-semibold mb-4 border border-amber-200 dark:border-amber-800">
          <BookOpenCheck className="w-4 h-4" />
          <span>로또 데이터 백과 &amp; 심층 리포트</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또그래 데이터 칼럼 아카이브
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          추첨기의 물리학부터 AC값 조합 수학, 게임 이론, 연금복권 비교, 세무·수령 실무, 소비자 보호까지 검증된
          전문 지식 15편을 개별 URL로 정리했습니다. 각 칼럼은 독립된 페이지에서 자세히 읽을 수 있습니다.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors border ${
              selectedCategory === cat
                ? 'bg-green-700 text-white border-green-700 shadow-xs'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-green-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
        <span>
          총 <strong className="text-green-700 dark:text-green-400">{filteredArticles.length}</strong>편의 심층 칼럼
        </span>
        <span className="hidden sm:inline">칼럼을 누르면 개별 URL로 이동합니다</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10">
        {filteredArticles.map((article) => (
          <Link
            key={article.slug}
            to={`/columns/${article.slug}/`}
            className="group flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-green-400 dark:hover:border-green-700 transition-all p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-300 font-semibold">
                <ArticleIcon icon={article.icon} className="w-3.5 h-3.5" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.readTime}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white leading-snug mb-2 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
              {article.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3">{article.subtitle}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 mb-5 flex-1">
              {article.summary}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400">
              <span className="inline-flex items-center gap-1">
                <Tag className="w-3 h-3" />
                최종 검수 {article.updatedAt}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-green-700 dark:text-green-400">
                칼럼 읽기
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 sm:p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">칼럼을 읽는 순서 추천</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 border border-gray-100 dark:border-gray-800">
            <strong className="block text-gray-900 dark:text-white mb-1">① 확률과 조합의 기초</strong>
            도박사의 오류, AC값, 번호 총합·홀짝 균형 칼럼을 먼저 읽으면 로또 통계를 이해하기 쉬워집니다.
          </div>
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 border border-gray-100 dark:border-gray-800">
            <strong className="block text-gray-900 dark:text-white mb-1">② 제도와 구매·수령</strong>
            판매금 배분, 이월 제한, 인터넷 구매, NH농협은행 본점 수령 절차를 확인해 실무 실수를 줄이세요.
          </div>
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 border border-gray-100 dark:border-gray-800">
            <strong className="block text-gray-900 dark:text-white mb-1">③ 세금과 소비자 보호</strong>
            당첨금 세금·공동구매 증여세, 연금복권 비교, AI 예측 사기 예방 칼럼은 당첨 전후 꼭 필요한 내용입니다.
          </div>
        </div>
      </section>

      <AdBanner />
    </div>
  );
}

function ColumnDetail({ slug }: { slug: string }) {
  const article = getColumnBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!article) {
    return <Navigate to="/columns/" replace />;
  }

  const sameCategory = COLUMNS.filter((item) => item.slug !== article.slug && item.category === article.category);
  const otherArticles = COLUMNS.filter((item) => item.slug !== article.slug && item.category !== article.category);
  const related = [...sameCategory, ...otherArticles].slice(0, 3);

  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path={`/columns/${article.slug}`} />

      <nav aria-label="breadcrumb" className="mb-5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
        <Link to="/columns/" className="inline-flex items-center gap-1 hover:text-green-700 dark:hover:text-green-400 transition-colors">
          <ChevronRight className="w-4 h-4 rotate-180" />
          심층 칼럼 목록
        </Link>
        <span className="mx-2 text-gray-300 dark:text-gray-700">/</span>
        <span className="text-gray-700 dark:text-gray-300">{article.category}</span>
      </nav>

      <article className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 sm:p-9">
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-300 font-semibold">
            <ArticleIcon icon={article.icon} className="w-4 h-4" />
            {article.category}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            읽기 시간 {article.readTime}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" />
            최종 검수 {article.updatedAt}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-snug mb-3">
          {article.title}
        </h1>
        <p className="text-sm sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
          {article.subtitle}
        </p>

        <div className="bg-gray-50 dark:bg-gray-800/50 p-4 sm:p-5 rounded-xl border border-gray-100 dark:border-gray-800 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
          <strong className="text-gray-900 dark:text-white block mb-1">핵심 요약</strong>
          {article.summary}
        </div>

        <div className="space-y-8 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 bg-gray-50/80 dark:bg-gray-800/30 p-4 sm:p-5 rounded-xl border border-gray-100 dark:border-gray-800/80 text-sm">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-8 p-4 sm:p-5 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 text-sm sm:text-base text-green-900 dark:text-green-200 leading-relaxed">
          <strong className="block mb-1">로또그래 핵심 인사이트</strong>
          {article.takeaway}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
          <span>이 칼럼은 참고용 정보이며 당첨을 보장하지 않습니다. 모든 조합의 1등 확률은 1/8,145,060으로 동일합니다.</span>
        </div>
      </article>

      <section className="mt-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-5 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">함께 읽으면 좋은 칼럼</h2>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {related.map((item) => (
            <Link key={item.slug} to={`/columns/${item.slug}/`} className="group block py-4 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 dark:text-green-400">
                  <Tag className="w-3 h-3" />
                  {item.category}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{item.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          to="/"
          className="flex items-center justify-between rounded-xl bg-green-700 hover:bg-green-800 text-white px-4 py-3 text-sm font-semibold transition-colors"
        >
          로또 번호 생성기 이용하기
          <ChevronRight className="w-4 h-4" />
        </Link>
        <Link
          to="/tax-calculator/"
          className="flex items-center justify-between rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-green-500 px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200 transition-colors"
        >
          당첨금 실수령액 계산하기
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="mt-8">
        <AdBanner />
      </div>
    </div>
  );
}

export default function Columns() {
  const { slug } = useParams<{ slug?: string }>();
  return slug ? <ColumnDetail slug={slug} /> : <ColumnsArchive />;
}
