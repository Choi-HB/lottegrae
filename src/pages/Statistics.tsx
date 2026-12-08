import { useState } from 'react';
import { BarChart3, TrendingUp, AlertOctagon, Sigma, Calculator, Sparkles } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';

export default function Statistics() {
  const [estFirstPrize, setEstFirstPrize] = useState<number>(2000000000);

  // Odd/Even distribution data
  const oddEvenData = [
    { ratio: '0:6', percent: 1.2, count: '1.2%' },
    { ratio: '1:5', percent: 9.3, count: '9.3%' },
    { ratio: '2:4', percent: 24.1, count: '24.1%' },
    { ratio: '3:3', percent: 32.8, count: '32.8%' },
    { ratio: '4:2', percent: 23.9, count: '23.9%' },
    { ratio: '5:1', percent: 7.5, count: '7.5%' },
    { ratio: '6:0', percent: 1.2, count: '1.2%' },
  ];

  // Sum range distribution data
  const sumData = [
    { range: '~80', percent: 2.1 },
    { range: '81~100', percent: 8.4 },
    { range: '101~120', percent: 19.3 },
    { range: '121~140', percent: 27.5 },
    { range: '141~160', percent: 23.2 },
    { range: '161~180', percent: 13.1 },
    { range: '181~200', percent: 4.8 },
    { range: '201~', percent: 1.6 },
  ];

  // AC value combinatorial distribution across 8,145,060 combinations
  const acDistData = [
    { ac: 'AC 0~4', percent: 2.8 },
    { ac: 'AC 5', percent: 6.1 },
    { ac: 'AC 6', percent: 12.1 },
    { ac: 'AC 7', percent: 19.8 },
    { ac: 'AC 8', percent: 26.4 },
    { ac: 'AC 9', percent: 20.7 },
    { ac: 'AC 10', percent: 12.1 },
  ];

  // Expected value calculation per 1,000 KRW ticket (gross)
  const ev1 = estFirstPrize / 8145060;
  const ev2 = 55000000 / 1357510;
  const ev3 = 1450000 / 35724;
  const ev4 = 50000 / 733;
  const ev5 = 5000 / 45;
  const totalGrossEV = Math.round(ev1 + ev2 + ev3 + ev4 + ev5);
  const returnRate = ((totalGrossEV / 1000) * 100).toFixed(1);

  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/statistics" />
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-4 border border-indigo-200 dark:border-indigo-800">
          <Sigma className="w-4 h-4" />
          <span>수학적 분석 & 확률 리포트</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또 6/45 확률과 통계학의 과학적 진실
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          1/8,145,060의 수학적 조합 공식부터 도박사의 오류 팩트 체크, 역대 출현 패턴 통계 분포를 정밀 분석합니다.
        </p>
      </div>

      <div className="space-y-6 sm:space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
        {/* Math Combination Section */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 overflow-hidden">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Sigma className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            1. 로또 1등 당첨 확률의 수학적 유도 공식
          </h2>
          <p className="mb-4">
            로또 6/45에서 1등에 당첨될 확률은 고등학교 수학의 조합(Combination) 공식을 통해 오차 없이 정확하게 계산됩니다. 서로 다른 45개의 숫자 중 순서와 상관없이 6개를 선택하는 경우의 수는 다음과 같습니다.
          </p>

          <div className="bg-gray-50 dark:bg-gray-800/60 p-5 rounded-xl border border-gray-200 dark:border-gray-700 font-mono text-center my-4 overflow-x-auto text-sm sm:text-base">
            <div className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              ₄₅C₆ = (45 × 44 × 43 × 42 × 41 × 40) ÷ (6 × 5 × 4 × 3 × 2 × 1)
            </div>
            <div className="text-gray-900 dark:text-white font-black text-lg sm:text-xl">
              = 8,145,060 가지
            </div>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            따라서 복권 1게임(1,000원)을 구매했을 때 1등에 당첨될 확률은 정확히 <strong>1 / 8,145,060 (약 0.00001227%)</strong>입니다. 
            이는 벼락을 맞아 사망할 확률(약 1/500,000)보다도 훨씬 낮은 극히 희박한 확률입니다.
          </p>
        </section>

        {/* Prize Tier Probability Table */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            2. 등위별 수학적 당첨 확률 및 경우의 수 총정리
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/60">
                <tr>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">등위</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">당첨 조합 수</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">수학적 확률</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">백분율(%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="px-4 py-3 font-bold text-amber-600">1등 (6개 일치)</td>
                  <td className="px-4 py-3 font-mono">1 조합</td>
                  <td className="px-4 py-3 font-semibold">1 / 8,145,060</td>
                  <td className="px-4 py-3">0.000012%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-blue-600">2등 (5개 + 보너스)</td>
                  <td className="px-4 py-3 font-mono">6 조합</td>
                  <td className="px-4 py-3 font-semibold">1 / 1,357,510</td>
                  <td className="px-4 py-3">0.000074%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-green-600">3등 (5개 일치)</td>
                  <td className="px-4 py-3 font-mono">228 조합</td>
                  <td className="px-4 py-3 font-semibold">1 / 35,724</td>
                  <td className="px-4 py-3">0.0028%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">4등 (4개 일치)</td>
                  <td className="px-4 py-3 font-mono">11,115 조합</td>
                  <td className="px-4 py-3 font-semibold">1 / 733</td>
                  <td className="px-4 py-3">0.136%</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">5등 (3개 일치)</td>
                  <td className="px-4 py-3 font-mono">182,780 조합</td>
                  <td className="px-4 py-3 font-semibold">1 / 45</td>
                  <td className="px-4 py-3">2.24%</td>
                </tr>
                <tr className="bg-indigo-50/40 dark:bg-indigo-950/20 font-bold">
                  <td className="px-4 py-3 text-indigo-900 dark:text-indigo-300">전체 당첨 확률 합계</td>
                  <td className="px-4 py-3 font-mono">194,130 조합</td>
                  <td className="px-4 py-3 text-indigo-600 dark:text-indigo-400">약 1 / 42</td>
                  <td className="px-4 py-3 text-indigo-600 dark:text-indigo-400">약 2.38%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            * 5등(5,000원)을 포함하여 어떤 등위든 한 번이라도 당첨될 확률은 약 2.38%(42게임당 1회)에 불과합니다.
          </p>
        </section>

        {/* Charts: Odd/Even & Sum Distribution */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            3. 역대 당첨 패턴 통계 분포 차트
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            모든 번호 조합은 수학적으로 동일한 확률을 갖지만, <strong>조합의 형태(홀짝 비율, 숫자 합계)</strong>로 분류하면 명확한 정규분포(Bell Curve)를 형성합니다. 로또그래는 바로 이 정규분포의 중심 구간을 추출하도록 필터를 설계했습니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Odd/Even Chart */}
            <div className="bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1 text-center">
                홀수:짝수 출현 비율 통계 (%)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-4">
                2:4, 3:3, 4:2 세 구간이 전체의 80.8% 점유
              </p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={oddEvenData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="ratio" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: any) => [`${value}%`, '출현율']} />
                    <Bar dataKey="percent" fill="#3B82F6" radius={[4, 4, 0, 0]}>
                      {oddEvenData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={['2:4', '3:3', '4:2'].includes(entry.ratio) ? '#2563EB' : '#94A3B8'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sum Range Chart */}
            <div className="bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1 text-center">
                6개 당첨 번호 총합 구간 통계 (%)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-4">
                100~170 사이 구간이 전체 당첨의 73% 이상 집중
              </p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sumData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="range" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: any) => [`${value}%`, '출현율']} />
                    <Bar dataKey="percent" fill="#10B981" radius={[4, 4, 0, 0]}>
                      {sumData.map((entry, index) => (
                        <Cell
                          key={`cell-sum-${index}`}
                          fill={['101~120', '121~140', '141~160'].includes(entry.range) ? '#059669' : '#94A3B8'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* AC Value & Combinatorial Distribution */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            4. AC값(산술적 복잡도) 조합론 분포
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            6개의 번호 쌍이 만드는 15개 차이값 중 서로 다른 값의 개수에서 5를 뺀 지표가 <strong>AC값(0~10)</strong>입니다. 전체 8,145,060개 조합 가운데 <strong>AC 7~10 구간이 약 79%</strong>를 차지합니다.
          </p>
          <div className="bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={acDistData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="ac" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value: any) => [`${value}%`, '전체 조합 비중']} />
                  <Bar dataKey="percent" radius={[4, 4, 0, 0]}>
                    {acDistData.map((entry, index) => (
                      <Cell
                        key={`cell-ac-${index}`}
                        fill={['AC 7', 'AC 8', 'AC 9', 'AC 10'].includes(entry.ac) ? '#7C3AED' : '#94A3B8'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Interactive Expected Value Simulator */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <Calculator className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            5. 로또 1게임(1,000원) 수학적 기대값(EV) 계산기
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
            한국 로또 6/45는 총 판매액의 50%를 당첨금으로 배분하고, 나머지 50%는 복권기금(42%) 및 운영비로 사용됩니다. 예상 1등 당첨금에 따른 1게임당 세전 기대가치를 확인해 보세요.
          </p>
          <div className="mb-5">
            <div className="flex flex-wrap gap-2 mb-3">
              {[
                { label: '1등 10억 원', value: 1000000000 },
                { label: '1등 20억 원 (평균)', value: 2000000000 },
                { label: '1등 35억 원', value: 3500000000 },
                { label: '이월 50억 원', value: 5000000000 },
              ].map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setEstFirstPrize(preset.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    estFirstPrize === preset.value
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 text-center">
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">1게임 구매 비용</span>
                <strong className="text-lg font-bold text-gray-900 dark:text-white">1,000원</strong>
              </div>
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">수학적 기대값 (세전)</span>
                <strong className="text-lg font-extrabold text-blue-600 dark:text-blue-400">약 {totalGrossEV.toLocaleString('ko-KR')}원</strong>
              </div>
              <div>
                <span className="text-xs text-gray-500 dark:text-gray-400 block">이론적 환급률</span>
                <strong className="text-lg font-bold text-gray-900 dark:text-white">{returnRate}%</strong>
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            * 기대값은 1~5등 각 등위의 당첨 확률에 평균 당첨금을 곱해 합산한 수치입니다. 세전 환급률이 50% 내외이므로 로또는 재테크가 아닌 건전한 여가로 즐기는 것이 수학적으로 합리적입니다.
          </p>
        </section>

        {/* Gambler's Fallacy & Independent Trials */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertOctagon className="w-6 h-6 text-amber-500" />
            6. 통계학적 오류: '도박사의 오류'와 '독립시행'의 진실
          </h2>
          <div className="space-y-4">
            <p>
              로또 번호를 분석할 때 가장 많이 범하는 대표적인 실수가 바로 <strong>'도박사의 오류(Gambler's Fallacy)'</strong>입니다.
            </p>
            <div className="p-4 bg-amber-50/50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/50">
              <strong className="block text-amber-900 dark:text-amber-200 mb-1 text-sm">
                흔한 착각: "최근 10주 동안 7번이 한 번도 안 나왔으니 이번 주에는 꼭 나올 것이다?"
              </strong>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                결론부터 말씀드리면 이는 <strong>완전히 잘못된 생각</strong>입니다. 
                로또 추첨은 매 회차마다 모든 공을 새로 넣고 돌리는 <strong>완벽한 독립시행(Independent Trial)</strong>입니다. 
                과거 10주간 7번이 나오지 않았든, 10주 연속으로 나왔든 간에 이번 주에 7번 공이 뽑힐 확률은 변함없이 정확히 <strong>6/45 (약 13.3%)</strong>로 언제나 동일합니다.
              </p>
            </div>
            <p className="text-sm">
              따라서 유료 사이트에서 "이번 주 특급 출현 예상 번호"를 판매하는 행위는 과학적 근거가 전혀 없는 사기 행위에 가깝습니다. 
              로또그래의 필터는 '특정 번호가 당첨될 확률을 조작'하는 것이 아니라, <strong>극단적으로 출현율이 낮은 비정상적 조합(예: 1, 2, 3, 4, 5, 6 같은 극단적 연속수나 1:5 극단적 홀짝 비율)을 걸러내는 통계적 편의 도구</strong>로 이해하시는 것이 올바릅니다.
            </p>
          </div>
        </section>

        {/* AdBanner in content-rich page */}
        <AdBanner />
      </div>
    </div>
  );
}
