import { useState } from 'react';
import { Calculator, DollarSign, HelpCircle, FileCheck, Info, ShieldCheck, Sparkles, Users } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';
import { TAX_FAQ } from '../lib/faqData';

export default function TaxCalculator() {
  const [prizeInput, setPrizeInput] = useState<string>('2000000000'); // default 2 billion KRW
  const [splitCount, setSplitCount] = useState<number>(1);

  // Parse input
  const rawAmount = parseInt(prizeInput.replace(/[^0-9]/g, ''), 10) || 0;

  // Calculation logic based on Korean Tax Law (2023 amendment onwards)
  // - 2,000,000 KRW or less: Tax-free
  // - 2,000,000 ~ 300,000,000 KRW: 22% (20% Income Tax + 2% Local Income Tax)
  // - Above 300,000,000 KRW: 33% (30% Income Tax + 3% Local Income Tax)
  const calculateTax = (amount: number) => {
    if (amount <= 2000000) {
      return {
        incomeTax: 0,
        localTax: 0,
        totalTax: 0,
        netAmount: amount,
        effectiveRate: 0,
      };
    }

    let incomeTax = 0;
    let localTax = 0;

    if (amount <= 300000000) {
      // 22% on total taxable amount
      incomeTax = Math.floor(amount * 0.20);
      localTax = Math.floor(incomeTax * 0.10);
    } else {
      // 300,000,000 tier
      const baseTaxable = 300000000;
      const excess = amount - 300000000;

      const baseIncomeTax = Math.floor(baseTaxable * 0.20);
      const excessIncomeTax = Math.floor(excess * 0.30);
      incomeTax = baseIncomeTax + excessIncomeTax;
      localTax = Math.floor(incomeTax * 0.10);
    }

    const totalTax = incomeTax + localTax;
    const netAmount = amount - totalTax;
    const effectiveRate = amount > 0 ? ((totalTax / amount) * 100).toFixed(2) : '0';

    return {
      incomeTax,
      localTax,
      totalTax,
      netAmount,
      effectiveRate,
    };
  };

  const result = calculateTax(rawAmount);

  const formatKRW = (val: number) => {
    return val.toLocaleString('ko-KR') + '원';
  };

  const formatKoreanUnits = (val: number) => {
    if (val === 0) return '0원';
    const eok = Math.floor(val / 100000000);
    const man = Math.floor((val % 100000000) / 10000);
    const remainder = val % 10000;

    let res = '';
    if (eok > 0) res += `${eok}억 `;
    if (man > 0) res += `${man}만 `;
    if (remainder > 0 || res === '') res += `${remainder.toLocaleString('ko-KR')}`;
    return res.trim() + '원';
  };

  const presets = [
    { label: '5만 원 (4등)', value: '50000' },
    { label: '150만 원 (3등)', value: '1500000' },
    { label: '5천만 원 (2등 평균)', value: '50000000' },
    { label: '10억 원', value: '1000000000' },
    { label: '20억 원 (1등 평균)', value: '2000000000' },
    { label: '30억 원', value: '3000000000' },
  ];

  const perPersonNet = splitCount > 1 ? Math.floor(result.netAmount / splitCount) : result.netAmount;

  const referenceBrackets = [10000000, 50000000, 100000000, 300000000, 500000000, 1000000000, 2000000000, 3000000000, 5000000000];

  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/tax-calculator" />
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-4 border border-blue-200 dark:border-blue-800">
          <Calculator className="w-4 h-4" />
          <span>로또 6/45 당첨금 계산기 · 최신 세법 반영</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또 당첨금 계산기
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          로또 당첨금액을 입력하시면 소득세와 지방소득세를 원천징수한 실제 통장 입금액(실수령액)을 즉시 계산해 드립니다.
        </p>
      </div>

      {/* Calculator Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 mb-8 sm:mb-10 overflow-hidden">
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
            당첨금액 입력 (원)
          </label>
          <div className="relative">
            <input
              type="text"
              value={rawAmount > 0 ? rawAmount.toLocaleString('ko-KR') : ''}
              onChange={(e) => setPrizeInput(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="예: 2,000,000,000"
              className="w-full text-xl sm:text-2xl font-bold px-4 py-3.5 pl-12 rounded-xl bg-gray-50 dark:bg-gray-800/80 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">₩</span>
          </div>
          {rawAmount > 0 && (
            <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mt-2">
              한글 환산: {formatKoreanUnits(rawAmount)}
            </p>
          )}
        </div>

        {/* Presets */}
        <div className="mb-8">
          <span className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
            빠른 금액 선택
          </span>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setPrizeInput(preset.value)}
                className="text-xs sm:text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors font-medium"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Calculation Summary Highlight */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white shadow-md mb-8">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase font-bold tracking-wider text-blue-100">최종 실제 입금액</span>
            <div className="text-3xl sm:text-4xl font-black mt-2 tracking-tight">
              {formatKRW(result.netAmount)}
            </div>
            <p className="text-blue-100 text-sm mt-1">
              ({formatKoreanUnits(result.netAmount)})
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-blue-400/40 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center sm:text-left">
            <div>
              <span className="text-xs text-blue-200 block">총 당첨금</span>
              <span className="font-bold text-sm sm:text-base">{formatKRW(rawAmount)}</span>
            </div>
            <div>
              <span className="text-xs text-blue-200 block">공제 세금 총액</span>
              <span className="font-bold text-sm sm:text-base text-amber-300">-{formatKRW(result.totalTax)}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-xs text-blue-200 block">실효 세율</span>
              <span className="font-bold text-sm sm:text-base">{result.effectiveRate}%</span>
            </div>
          </div>
        </div>

        {/* Detailed Tax Breakdown Table */}
        <div className="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
          <div className="bg-gray-50 dark:bg-gray-800/60 px-5 py-3 border-b border-gray-200 dark:border-gray-800">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">세부 공제 내역서</h3>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
            <div className="flex justify-between items-center px-5 py-3">
              <span className="text-gray-600 dark:text-gray-400">총 당첨금</span>
              <span className="font-semibold text-gray-900 dark:text-white">{formatKRW(rawAmount)}</span>
            </div>
            <div className="flex justify-between items-center px-5 py-3">
              <div className="flex flex-col">
                <span className="text-gray-600 dark:text-gray-400">소득세 (국세)</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {rawAmount <= 2000000 ? '비과세 적용' : '3억 이하 20%, 3억 초과 30%'}
                </span>
              </div>
              <span className="font-semibold text-red-600 dark:text-red-400">-{formatKRW(result.incomeTax)}</span>
            </div>
            <div className="flex justify-between items-center px-5 py-3">
              <div className="flex flex-col">
                <span className="text-gray-600 dark:text-gray-400">지방소득세 (주민세)</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">소득세액의 10%</span>
              </div>
              <span className="font-semibold text-red-600 dark:text-red-400">-{formatKRW(result.localTax)}</span>
            </div>
            <div className="flex justify-between items-center px-5 py-3 bg-gray-50/50 dark:bg-gray-800/30">
              <span className="font-bold text-gray-900 dark:text-white">세금 합계 (원천징수액)</span>
              <span className="font-bold text-red-600 dark:text-red-400">-{formatKRW(result.totalTax)}</span>
            </div>
            <div className="flex justify-between items-center px-5 py-3.5 bg-blue-50/50 dark:bg-blue-950/20 font-bold">
              <span className="text-blue-900 dark:text-blue-300">최종 실수령액</span>
              <span className="text-blue-600 dark:text-blue-400 text-base">{formatKRW(result.netAmount)}</span>
            </div>
          </div>
        </div>

        {/* Group Purchase Split Calculator */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                공동구매 인원별 1인당 실수령액 계산
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                가족, 동료와 함께 구매한 경우 인원수로 나눈 세후 예상 수령액을 확인하세요.
              </p>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 8, 10].map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setSplitCount(cnt)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    splitCount === cnt
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-indigo-400'
                  }`}
                >
                  {cnt}명
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-100 dark:border-indigo-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs text-indigo-700 dark:text-indigo-300 font-semibold block">
                {splitCount === 1 ? '단독 구매 기준 실수령액' : `${splitCount}명 균등 분배 시 1인당 세후 수령액`}
              </span>
              <span className="text-xl sm:text-2xl font-black text-indigo-950 dark:text-white">
                {formatKRW(perPersonNet)}
              </span>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 ml-2">
                ({formatKoreanUnits(perPersonNet)})
              </span>
            </div>
            {splitCount > 1 && (
              <p className="text-[11px] sm:text-xs text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">
                * 공동구매 분배금을 증여세 없이 수령하려면 당첨금 수령 전 공동구매 약정서 및 송금 내역을 구비해야 합니다.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Reference Table across Common Prize Brackets */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 mb-8 overflow-hidden">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <FileCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
          주요 당첨금액 구간별 세금 및 실수령액 일람표
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4">
          세법 개정 기준에 따라 금액대별 공제 세액과 최종 통장 입금액(실효세율)을 미리 비교해 볼 수 있습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60">
              <tr>
                <th className="px-3 sm:px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">총 당첨금</th>
                <th className="px-3 sm:px-4 py-3 text-right font-bold text-gray-700 dark:text-gray-300">공제 세액</th>
                <th className="px-3 sm:px-4 py-3 text-right font-bold text-gray-700 dark:text-gray-300">실제 수령액</th>
                <th className="px-3 sm:px-4 py-3 text-right font-bold text-gray-700 dark:text-gray-300">실효세율</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {referenceBrackets.map((amt) => {
                const calc = calculateTax(amt);
                return (
                  <tr key={amt} className="hover:bg-gray-50/70 dark:hover:bg-gray-800/30">
                    <td className="px-3 sm:px-4 py-2.5 font-semibold text-gray-900 dark:text-white">{formatKoreanUnits(amt)}</td>
                    <td className="px-3 sm:px-4 py-2.5 text-right text-red-600 dark:text-red-400">-{formatKRW(calc.totalTax)}</td>
                    <td className="px-3 sm:px-4 py-2.5 text-right font-bold text-blue-600 dark:text-blue-400">{formatKRW(calc.netAmount)}</td>
                    <td className="px-3 sm:px-4 py-2.5 text-right text-gray-600 dark:text-gray-400">{calc.effectiveRate}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Comprehensive Tax Guide & Knowledge Section */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 space-y-6 sm:space-y-8 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-8 overflow-hidden">
        <header className="border-b border-gray-100 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <Info className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            로또 당첨금 세금 및 수령에 관한 필수 세무 상식
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            기획재정부 세법 개정 사항 및 당첨금 수령 시 반드시 알아야 할 법률적 가이드라인입니다.
          </p>
        </header>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            1. 2023년 세법 개정: 3등 당첨금 전액 비과세 혜택
          </h3>
          <p>
            기존 소득세법상 복권 당첨금 비과세 기준은 5만 원 이하였습니다. 따라서 5만 원인 4등까지만 비과세였고, 당첨금이 약 100~200만 원 선인 3등 당첨금은 22%의 세금을 공제받았습니다. 
            그러나 <strong>2023년 1월 1일부터 소득세법이 개정되어 비과세 기준선이 200만 원 이하로 대폭 상향</strong>되었습니다. 
            따라서 통상 150만 원 안팎인 <strong>로또 3등 당첨금은 세금을 한 푼도 떼지 않고 100% 전액 수령</strong>하실 수 있습니다.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            2. 과세 구간별 세율 (소득세 + 지방소득세)
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm mt-2">
              <thead className="bg-gray-50 dark:bg-gray-800/50">
                <tr>
                  <th className="px-4 py-2 text-left font-bold text-gray-700 dark:text-gray-300">당첨금액 구간</th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700 dark:text-gray-300">소득세</th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700 dark:text-gray-300">지방소득세</th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700 dark:text-gray-300">합산 세율</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="px-4 py-2 font-medium">200만 원 이하</td>
                  <td className="px-4 py-2 text-green-600 font-semibold">0% (면세)</td>
                  <td className="px-4 py-2 text-green-600 font-semibold">0%</td>
                  <td className="px-4 py-2 text-green-600 font-bold">비과세 (0%)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">200만 원 초과 ~ 3억 원 이하</td>
                  <td className="px-4 py-2">20%</td>
                  <td className="px-4 py-2">2%</td>
                  <td className="px-4 py-2 font-bold text-blue-600 dark:text-blue-400">22%</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 font-medium">3억 원 초과분</td>
                  <td className="px-4 py-2">30%</td>
                  <td className="px-4 py-2">3%</td>
                  <td className="px-4 py-2 font-bold text-red-600 dark:text-red-400">33%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            * 3억 원 초과 금액 전체에 대해 33%가 적용되는 것이 아니며, 3억 원까지는 22%, 3억 원을 초과하는 분에 대해서만 33% 누진세율이 적용됩니다.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            3. 종합소득세 합산 과세 여부 (무조건 분리과세)
          </h3>
          <p>
            복권 당첨금은 세법상 <strong>'기타소득'</strong>에 해당하지만, 소득세법 제14조에 따라 <strong>'무조건 분리과세'</strong> 대상입니다. 
            즉, 지급처인 농협은행에서 세금을 원천징수하는 순간 납세 의무가 종결됩니다. 매년 5월에 진행하는 종합소득세 신고 시 본인의 근로소득, 사업소득, 부동산 임대소득 등과 <strong>절대 합산되지 않으므로 소득세율이 올라갈 걱정을 하지 않으셔도 됩니다.</strong>
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
            4. 가족에게 당첨금을 나눠줄 때의 증여세 주의사항
          </h3>
          <p className="mb-2">
            로또 1등에 당첨된 후 가족이나 친지에게 당첨금을 무상으로 나누어줄 경우, 받는 사람에게 <strong>증여세</strong>가 과세됩니다. 10년간 합산하여 적용되는 증여세 면제 한도는 다음과 같습니다.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li><strong>배우자:</strong> 10년간 6억 원까지 증여세 면제</li>
            <li><strong>직계존비속 (성인 자녀):</strong> 10년간 5천만 원까지 면제 (미성년 자녀는 2천만 원)</li>
            <li><strong>직계존속 (부모님):</strong> 10년간 5천만 원까지 면제</li>
            <li><strong>기타 친족 (형제, 자매, 며느리, 사위 등):</strong> 10년간 1천만 원까지 면제</li>
          </ul>
        </div>
      </section>

      {/* Tax FAQ Section */}
      <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 mb-8 overflow-hidden">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          로또 당첨금 세금 자주 묻는 질문 (FAQ)
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4">
          당첨금 세율과 비과세 기준, 증여세에 대해 가장 많이 받는 질문을 정리했습니다.
        </p>
        <div className="space-y-3">
          {TAX_FAQ.map((item, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 mb-1.5">Q. {item.question}</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">A. {item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AdBanner in content-rich page */}
      <AdBanner />
    </div>
  );
}
