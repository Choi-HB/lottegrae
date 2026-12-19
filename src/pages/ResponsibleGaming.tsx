import { ShieldCheck, Heart, AlertTriangle, Phone, ExternalLink, CheckCircle, HelpCircle } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';

export default function ResponsibleGaming() {
  const rules = [
    { title: '1인 1회 10만 원 구매 한도 준수', desc: '복권 및 복권기금법령에 따라 1회에 10만 원을 초과하여 복권을 구매하는 행위는 엄격히 제한됩니다.' },
    { title: '만 19세 미만 청소년 구매 절대 불가', desc: '청소년 보호법 및 복권법에 의해 미성년자에게는 복권을 판매할 수 없으며 당첨금도 지급되지 않습니다.' },
    { title: '생활비가 아닌 소소한 여가 비용으로만 즐기기', desc: '로또는 인생 역전의 투자가 아닌, 일주일간의 소소한 설렘과 행복을 사는 건전한 레저 활동입니다.' },
    { title: '빚을 내어 복권을 구매하는 행위 금지', desc: '대출이나 차용을 통해 복권을 구매하는 것은 심각한 도박 중독의 전형적인 초기 증상입니다.' },
    { title: '당첨 실패를 만회하기 위해 연속 구매하지 않기', desc: '낙첨 시 손실을 즉시 만회하려는 추격 매수는 과몰입을 야기하므로 계획된 예산 내에서만 이용하세요.' },
  ];

  const selfCheckQuestions = [
    '복권을 구매하기 위해 계획했던 금액보다 더 많은 돈을 쓴 적이 있습니까?',
    '잃은 돈을 만회하기 위해 다음 날 곧바로 다시 복권을 구매한 적이 있습니까?',
    '복권 구매 금액이나 빈도에 대해 가족이나 지인에게 거짓말을 한 적이 있습니까?',
    '복권을 사지 못하면 초조하거나 불안하고 집중하기 어렵습니까?',
    '복권 구매 비용 때문에 생활비, 공과금 지출에 곤란을 겪은 적이 있습니까?',
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/responsible-gaming" />
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-4 border border-teal-200 dark:border-teal-800">
          <ShieldCheck className="w-4 h-4" />
          <span>건전한 복권 문화 캠페인</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          건전한 복권 문화 및 과몰입 예방 가이드
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          로또그래는 무리한 과몰입을 예방하고, 나눔과 공익을 실천하는 건강한 복권 소비 문화를 적극적으로 지지합니다.
        </p>
      </div>

      <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
        {/* Core Principles */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            1. 건전한 복권 구매 5대 수칙
          </h2>
          <div className="space-y-3">
            {rules.map((rule, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40">
                <strong className="block text-gray-900 dark:text-white text-base mb-1">
                  {idx + 1}. {rule.title}
                </strong>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lottery Fund & Public Contribution */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500" />
            2. 내가 산 복권 한 장의 가치: 복권기금의 사회공헌
          </h2>
          <p className="mb-4">
            로또 복권 1,000원 1게임을 구매하면, 그중 <strong>436원(43.6%)이 정부의 '복권기금'으로 자동 적립</strong>됩니다. 
            매년 조성되는 수조 원의 복권기금은 소외된 이웃을 돌보고 우리 사회의 안전망을 튼튼히 하는 공익 사업에 전액 사용됩니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div className="p-4 bg-teal-50/50 dark:bg-teal-950/20 rounded-xl border border-teal-100 dark:border-teal-900/40">
              <strong className="block text-teal-900 dark:text-teal-300 mb-1 font-bold">저소득층 주거 복지</strong>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                취약계층을 위한 임대주택 건설 및 다가구 매입 임대 사업, 주거급여 지원
              </p>
            </div>
            <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/40">
              <strong className="block text-blue-900 dark:text-blue-300 mb-1 font-bold">장학 사업 및 청소년 지원</strong>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                꿈사다리 장학금 지원 및 소외계층 아동 교육·양육 환경 개선 사업
              </p>
            </div>
            <div className="p-4 bg-purple-50/50 dark:bg-purple-950/20 rounded-xl border border-purple-100 dark:border-purple-900/40">
              <strong className="block text-purple-900 dark:text-purple-300 mb-1 font-bold">문화·보훈·재난 구호</strong>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                취약계층 문화누리카드 지원, 국가유공자 복지 증진, 재난 긴급 구호 활동
              </p>
            </div>
          </div>
        </section>

        {/* Self-check Checklist */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            3. 복권 과몰입 자가진단 체크리스트
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            최근 1년간 복권 구매 습관에 대해 솔직하게 점검해 보세요.
          </p>
          <div className="space-y-2">
            {selfCheckQuestions.map((q, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800">
                <span className="font-bold text-teal-600 dark:text-teal-400 text-sm">{idx + 1}.</span>
                <span className="text-xs sm:text-sm text-gray-800 dark:text-gray-200">{q}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-4">
            * 2개 이상 해당된다면 복권 구매를 일시 중단하시고 예산 계획을 재점검하거나 전문가의 도움을 받으시길 권장합니다.
          </p>
        </section>

        {/* Helpline */}
        <section className="bg-gradient-to-br from-teal-600 to-emerald-700 rounded-2xl p-6 sm:p-8 text-white shadow-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="px-2.5 py-1 rounded bg-white/20 text-xs font-bold uppercase tracking-wider">
                국가 공인 무료 상담
              </span>
              <h3 className="text-2xl sm:text-3xl font-black mt-2">
                도박 문제 전문 상담 헬프라인 (국번없이 1336)
              </h3>
              <p className="text-teal-100 text-sm mt-2 max-w-xl leading-relaxed">
                복권이나 도박 문제로 본인 또는 가족이 고통받고 계시다면 24시간 언제든지 무료로 전문가의 비밀 보장 상담을 받으실 수 있습니다.
              </p>
            </div>
            <div className="text-center shrink-0">
              <a
                href="tel:1336"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-teal-800 font-bold rounded-xl shadow-lg hover:bg-teal-50 transition-colors text-base"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                전화 걸기 (1336)
              </a>
              <span className="block text-xs text-teal-100 mt-2">365일 24시간 무료 전화 상담</span>
            </div>
          </div>
        </section>

        {/* AdBanner in content-rich page */}
        <AdBanner />
      </div>
    </div>
  );
}
