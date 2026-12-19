import { useState } from 'react';
import { BarChart3, TrendingUp, AlertOctagon, Sigma, Calculator, Sparkles } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';

export default function Statistics() {
  const [estFirstPrize, setEstFirstPrize] = useState<number>(2000000000);

  // Odd/Even distribution data — exact counts over all 8,145,060 combinations (23 odd, 22 even)
  const oddEvenData = [
    { ratio: '0:6', percent: 0.92, count: '0.92%' },
    { ratio: '1:5', percent: 7.44, count: '7.44%' },
    { ratio: '2:4', percent: 22.72, count: '22.72%' },
    { ratio: '3:3', percent: 33.48, count: '33.48%' },
    { ratio: '4:2', percent: 25.11, count: '25.11%' },
    { ratio: '5:1', percent: 9.09, count: '9.09%' },
    { ratio: '6:0', percent: 1.24, count: '1.24%' },
  ];

  // Sum range distribution data — exact counts over all 8,145,060 combinations
  const sumData = [
    { range: '~80', percent: 2.67 },
    { range: '81~100', percent: 8.16 },
    { range: '101~120', percent: 17.58 },
    { range: '121~140', percent: 24.83 },
    { range: '141~160', percent: 23.65 },
    { range: '161~180', percent: 15.13 },
    { range: '181~200', percent: 6.26 },
    { range: '201~', percent: 1.72 },
  ];

  // AC value combinatorial distribution — exact counts over all 8,145,060 combinations
  const acDistData = [
    { ac: 'AC 0~4', percent: 1.7 },
    { ac: 'AC 5', percent: 2.95 },
    { ac: 'AC 6', percent: 10.11 },
    { ac: 'AC 7', percent: 14.1 },
    { ac: 'AC 8', percent: 32.85 },
    { ac: 'AC 9', percent: 19.76 },
    { ac: 'AC 10', percent: 18.54 },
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
            3. 로또 6/45 조합 분포 통계 차트
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            모든 번호 조합은 수학적으로 동일한 확률을 갖지만, <strong>조합의 형태(홀짝 비율, 숫자 합계)</strong>로 분류하면 명확한 정규분포(Bell Curve)를 형성합니다. 아래 수치는 전체 8,145,060개 조합을 전수 계산한 정확한 이론 분포입니다. 로또그래는 바로 이 정규분포의 중심 구간을 추출하도록 필터를 설계했습니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Odd/Even Chart */}
            <div className="bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1 text-center">
                홀수:짝수 조합 분포 (%)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-4">
                2:4, 3:3, 4:2 세 구간이 전체의 81.3% 점유
              </p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={oddEvenData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="ratio" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: any) => [`${value}%`, '조합 비중']} />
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
                6개 번호 총합 구간 조합 분포 (%)
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-4">
                101~160 구간이 66.1%, 100~170 구간은 75.5% 집중
              </p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sumData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="range" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: any) => [`${value}%`, '조합 비중']} />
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
            6개의 번호 쌍이 만드는 15개 차이값 중 서로 다른 값의 개수에서 5를 뺀 지표가 <strong>AC값(0~10)</strong>입니다. 전체 8,145,060개 조합을 전수 계산하면 <strong>AC 7~10 구간이 정확히 85.24%</strong>(6,943,080개 조합, AC 8이 약 32.85%로 최다)를 차지합니다.
          </p>

          {/* AC값 계산 예시로 쉽게 이해하기 */}
          <div className="mb-6 rounded-xl border border-purple-200 dark:border-purple-900/50 bg-purple-50/40 dark:bg-purple-950/20 p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
              AC값 계산 예시로 쉽게 이해하기
            </h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
              AC값은 <strong>“6개 번호로 만드는 15쌍의 차이를 세고, 5를 빼는”</strong> 단순한 계산입니다. 아래 세 단계만 따라가면 누구나 직접 계산할 수 있습니다.
            </p>

            {/* Step 1 */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 mb-3">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base mb-1">
                ① 왜 15쌍일까요? (5 + 4 + 3 + 2 + 1 = 15)
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                6개 번호 중 2개를 골라 짝을 짓는 방법(6C2)은 <strong>5 + 4 + 3 + 2 + 1 = 15쌍</strong>입니다.
                가장 작은 번호는 나머지 5개와 5쌍, 두 번째 번호는 그보다 큰 4개와 4쌍, 세 번째는 3쌍, 네 번째는 2쌍, 다섯 번째는 1쌍을 만들기 때문입니다.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 mb-3">
              <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base mb-1">
                ② 왜 5를 뺄까요? (점수 범위 0~10)
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                가장 큰 번호에서 나머지 5개 번호를 각각 빼면 <strong>서로 다른 5개의 차이</strong>가 무조건 생깁니다(예: 35−1=34, 35−3=32, 35−7=28, 35−12=23, 35−20=15).
                따라서 서로 다른 차이값의 개수 D는 항상 5 이상이고, 여기서 5를 빼면 최소값이 0이 됩니다. 반대로 15쌍의 차이가 모두 다르면 D = 15가 되어 <strong>15 − 5 = 10</strong>이 최댓값이 됩니다.
              </p>
              <div className="mt-2 bg-gray-50 dark:bg-gray-800/60 rounded-lg px-3 py-2 text-center font-mono text-xs sm:text-sm text-purple-700 dark:text-purple-300 font-bold overflow-x-auto">
                AC값 = (서로 다른 차이값의 개수 D) − 5 → 0 ~ 10
              </div>
            </div>

            {/* Step 3: examples */}
            <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base mt-4 mb-2">
              ③ 실제 조합으로 계산해 보기
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* AC = 0 */}
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">AC = 0</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    가장 규칙적인 배열
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <span
                      key={n}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-bold text-sm"
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/60 rounded-lg p-2.5 mb-2 overflow-x-auto">
                  <div>2−1=1, 3−1=2, 4−1=3, 5−1=4, 6−1=5</div>
                  <div>3−2=1, 4−2=2, 5−2=3, 6−2=4</div>
                  <div>4−3=1, 5−3=2, 6−3=3</div>
                  <div>5−4=1, 6−4=2</div>
                  <div>6−5=1</div>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  15개 차이값을 모두 모아도 <strong>1, 2, 3, 4, 5</strong> 다섯 종류뿐입니다(서로 다른 값 D = 5).
                </p>
                <div className="mt-2 rounded-lg bg-purple-50 dark:bg-purple-950/30 px-3 py-2 text-center font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                  5 − 5 = 0
                </div>
              </div>

              {/* AC = 10 */}
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">AC = 10</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300">
                    가장 고르게 퍼진 배열
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {[1, 3, 7, 12, 20, 35].map((n) => (
                    <span
                      key={n}
                      className="inline-flex items-center justify-center min-w-8 h-8 px-2 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-800 dark:text-purple-200 font-bold text-sm"
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/60 rounded-lg p-2.5 mb-2 overflow-x-auto">
                  <div>3−1=2, 7−1=6, 12−1=11, 20−1=19, 35−1=34</div>
                  <div>7−3=4, 12−3=9, 20−3=17, 35−3=32</div>
                  <div>12−7=5, 20−7=13, 35−7=28</div>
                  <div>20−12=8, 35−12=23</div>
                  <div>35−20=15</div>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  차이값 <strong>2, 6, 11, 19, 34, 4, 9, 17, 32, 5, 13, 28, 8, 23, 15</strong> 15개가 모두 서로 다릅니다(서로 다른 값 D = 15).
                </p>
                <div className="mt-2 rounded-lg bg-purple-50 dark:bg-purple-950/30 px-3 py-2 text-center font-mono text-sm font-bold text-purple-700 dark:text-purple-300">
                  15 − 5 = 10
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mt-3 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              <strong>꼭 기억하세요:</strong> 전체 8,145,060개 조합 중 AC 7~10 구간은 정확히 <strong>85.24%</strong>(6,943,080개 조합)입니다.
              다만 AC값은 번호들이 얼마나 고르게 퍼져 있는지 보여주는 <strong>구조적 산개 지표</strong>일 뿐이며, AC값이 높다고 특정 조합의 당첨 확률이 높아지거나 당첨이 보장되는 것은 아닙니다.
              어떤 조합이든 1등 당첨 확률은 1/8,145,060으로 같습니다.
            </div>
          </div>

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
            한국 로또 6/45는 총 판매액의 50%를 당첨금으로 배분하고, 나머지 50%는 복권기금 43.6%, 판매점 수수료 5.4%, 사업운영비 1.0%로 사용됩니다. 예상 1등 당첨금에 따른 1게임당 세전 기대가치를 확인해 보세요.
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
