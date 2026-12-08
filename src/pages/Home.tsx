import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Dices, RotateCcw, Save, Settings2, Calculator, BarChart3, BookOpen, ShieldCheck, ArrowRight, Activity, BookOpenCheck, Minus, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { cn, getNumberColor } from '../lib/utils';
import { analyzeCombination } from '../lib/lottoAnalysis';
import LottoAnimationModal from '../components/LottoAnimationModal';
import AdBanner from '../components/AdBanner';
import RecommendedSites from '../components/RecommendedSites';
import SeoHead from '../components/SeoHead';
import ShareActions from '../components/ShareActions';
import { useToast } from '../hooks/useToast';

type PatternType = 'random' | 'even_odd' | 'sum_range' | 'consecutive';

export default function Home() {
  const { user } = useAuth();
  
  const [included, setIncluded] = useState<number[]>([]);
  const [excluded, setExcluded] = useState<number[]>([]);
  const [pattern, setPattern] = useState<PatternType>('random');
  const [generatedCount, setGeneratedCount] = useState(5);
  const [results, setResults] = useState<number[][]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isAnimationOpen, setIsAnimationOpen] = useState(false);
  const [pendingResults, setPendingResults] = useState<number[][]>([]);
  const [inspectNumbers, setInspectNumbers] = useState<number[]>([3, 12, 19, 27, 34, 42]);
  const [showNumberFilters, setShowNumberFilters] = useState(true);
  const { showToast } = useToast();

  const adjustGameCount = (delta: number) => {
    setGeneratedCount((prev) => Math.min(10, Math.max(1, prev + delta)));
  };

  const resultsShareText =
    results.length > 0
      ? `[로또그래 추천 번호]\n${results.map((comb, i) => `${i + 1}게임: ${comb.join(', ')}`).join('\n')}`
      : '로또그래에서 무료 로또 번호 생성과 AC값·당첨금 계산을 이용해 보세요!';

  const toggleInspectNumber = (num: number) => {
    if (inspectNumbers.includes(num)) {
      setInspectNumbers((prev) => prev.filter((n) => n !== num));
    } else {
      if (inspectNumbers.length >= 6) {
        showToast('조합 분석은 최대 6개 번호까지 선택 가능합니다.', 'info');
        return;
      }
      setInspectNumbers((prev) => [...prev, num].sort((a, b) => a - b));
    }
  };

  const toggleNumber = (num: number, type: 'include' | 'exclude') => {
    if (type === 'include') {
      if (excluded.includes(num)) setExcluded(prev => prev.filter(n => n !== num));
      if (included.includes(num)) {
        setIncluded(prev => prev.filter(n => n !== num));
      } else {
        if (included.length >= 5) {
          showToast('고정수는 최대 5개까지만 선택 가능합니다.', 'error');
          return;
        }
        setIncluded(prev => [...prev, num]);
      }
    } else {
      if (included.includes(num)) setIncluded(prev => prev.filter(n => n !== num));
      if (excluded.includes(num)) {
        setExcluded(prev => prev.filter(n => n !== num));
      } else {
        if (excluded.length >= 39) {
          showToast('제외수가 너무 많습니다. (최대 39개)', 'error');
          return;
        }
        setExcluded(prev => [...prev, num]);
      }
    }
  };

  const generateLotto = () => {
    const pool = Array.from({ length: 45 }, (_, i) => i + 1).filter(n => !excluded.includes(n) && !included.includes(n));
    const needed = 6 - included.length;
    
    if (pool.length < needed) {
      showToast('생성 가능한 번호가 부족합니다. 제외수를 줄이거나 고정수를 추가해주세요.', 'error');
      return;
    }

    const newResults: number[][] = [];
    
    for (let j = 0; j < generatedCount; j++) {
      let attempts = 0;
      let candidate: number[] = [];
      
      while (attempts < 2000) {
        const needed = 6 - included.length;
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, needed);
        candidate = [...included, ...selected].sort((a, b) => a - b);
        
        let valid = false;
        if (pattern === 'even_odd') {
          const evens = candidate.filter(n => n % 2 === 0).length;
          if (evens >= 2 && evens <= 4) valid = true;
        } else if (pattern === 'sum_range') {
          const sum = candidate.reduce((a, b) => a + b, 0);
          if (sum >= 100 && sum <= 170) valid = true;
        } else if (pattern === 'consecutive') {
          let hasConsecutive = false;
          for (let i = 0; i < candidate.length - 1; i++) {
            if (candidate[i + 1] - candidate[i] === 1) hasConsecutive = true;
          }
          if (hasConsecutive) valid = true;
        } else {
          valid = true;
        }

        if (valid) break;
        attempts++;
      }
      newResults.push(candidate);
    }
    setPendingResults(newResults);
    setIsAnimationOpen(true);
  };

  const handleAnimationClose = () => {
    setIsAnimationOpen(false);
    setResults(pendingResults);
  };

  const saveCombination = async (numbers: number[]) => {
    if (!user) {
      showToast('로그인 후 이용 가능합니다.', 'info');
      return;
    }
    setIsSaving(true);
    try {
      const combinationId = Date.now().toString() + Math.random().toString(36).substring(2, 9);
      const docRef = doc(collection(db, `users/${user.uid}/savedCombinations`), combinationId);
      
      await setDoc(docRef, {
        userId: user.uid,
        numbers,
        createdAt: serverTimestamp()
      });
      showToast('저장완료', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/savedCombinations`);
      showToast('저장에 실패했습니다.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const resetSelection = () => {
    setIncluded([]);
    setExcluded([]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4 sm:py-8 px-3.5 sm:px-6 overflow-hidden">
      <SeoHead path="/" />
      
      {/* Decorative Emerald Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 via-green-700 to-teal-700 text-white p-4 sm:p-6 mb-5 shadow-md border border-emerald-600/40">
        <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/10 blur-xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-emerald-300/10 blur-xl" />
        <div className="relative text-center">
          <h1 className="text-[18px] sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-xs">
            로또 6/45 번호 생성 &amp; 조합 분석기
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1.5 leading-relaxed">
            고정수·제외수 맞춤 추출부터 AC값·총합·홀짝 비율 정밀 진단까지 한곳에서 이용하세요.
          </p>
        </div>
      </div>

      {/* Top Quick Generator Card (Always Immediately Visible) */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-5 mb-5 overflow-hidden">
        <div className="flex flex-col gap-4">
          {/* Quick Game Count + Pattern Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            {/* Easy Game Count Adjuster */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                  생성 게임 수 간편 조절
                </label>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md">
                  {generatedCount}게임 (₩{(generatedCount * 1000).toLocaleString('ko-KR')})
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 border border-gray-200 dark:border-gray-700">
                  <button
                    type="button"
                    onClick={() => adjustGameCount(-1)}
                    disabled={generatedCount <= 1}
                    aria-label="게임 수 줄이기"
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 shadow-xs hover:bg-gray-50 disabled:opacity-40 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-extrabold text-sm text-gray-900 dark:text-white">
                    {generatedCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustGameCount(1)}
                    disabled={generatedCount >= 10}
                    aria-label="게임 수 늘리기"
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 shadow-xs hover:bg-gray-50 disabled:opacity-40 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1 flex-1">
                  {[1, 3, 5, 10].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setGeneratedCount(n)}
                      className={cn(
                        'py-2 rounded-xl text-xs font-bold border transition-all',
                        generatedCount === n
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-emerald-500'
                      )}
                    >
                      {n}개
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pattern Filter + Primary Generate CTA */}
            <div className="flex flex-col sm:flex-row gap-2.5 sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  패턴 필터
                </label>
                <select
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value as PatternType)}
                  className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-xs sm:text-sm font-medium rounded-xl focus:ring-emerald-500 focus:border-emerald-500 block p-2.5"
                >
                  <option value="random">완전 랜덤</option>
                  <option value="even_odd">홀짝 균형 (2:4 ~ 4:2)</option>
                  <option value="sum_range">합계 구간 (100 ~ 170)</option>
                  <option value="consecutive">연속 번호 포함</option>
                </select>
              </div>
              <button
                onClick={generateLotto}
                className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-xl transition-all shadow-md hover:shadow-lg shrink-0"
              >
                <Dices className="w-5 h-5 mr-2 shrink-0" />
                <span>번호 생성하기</span>
              </button>
            </div>
          </div>

          {/* Active Constraints Summary + SNS Site Share */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>고정수 <strong className="text-blue-600 dark:text-blue-400">{included.length}개</strong></span>
              <span>•</span>
              <span>제외수 <strong className="text-red-600 dark:text-red-400">{excluded.length}개</strong></span>
              {(included.length > 0 || excluded.length > 0) && (
                <button
                  type="button"
                  onClick={resetSelection}
                  className="inline-flex items-center text-xs text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 underline ml-1"
                >
                  <RotateCcw className="w-3 h-3 mr-0.5" />
                  선택 초기화
                </button>
              )}
            </div>
            <ShareActions text={resultsShareText} compact />
          </div>
        </div>
      </div>

      {/* Generated Results (Appears Immediately Above Fixed/Excluded Grids) */}
      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-900 shadow-sm border border-emerald-200 dark:border-emerald-900/60 rounded-2xl p-4 sm:p-6 mb-5 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-100 dark:border-gray-800">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                생성 결과 ({results.length}게임) 및 실시간 수학 분석
              </h3>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                각 조합의 총합 · 홀짝 · 고저 · AC값 자동 산출
              </span>
            </div>
            <ShareActions
              title="로또그래 추천 번호 조합"
              text={resultsShareText}
            />
          </div>
          <div className="space-y-3 sm:space-y-4">
            {results.map((comb, idx) => {
              const analysis = analyzeCombination(comb);
              return (
                <div key={idx} className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 w-full overflow-hidden">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="flex flex-nowrap gap-1.5 sm:gap-2 justify-center items-center w-full sm:w-auto overflow-x-auto py-1">
                      <span className="text-xs font-bold text-gray-400 mr-1 shrink-0">{idx + 1}</span>
                      {(comb || []).map((num, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-xs sm:text-sm md:text-base font-bold shadow-xs shrink-0",
                            getNumberColor(num)
                          )}
                        >
                          {num}
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => saveCombination(comb)}
                      disabled={isSaving}
                      className="w-full sm:w-auto flex items-center justify-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-xs sm:text-sm font-medium transition-colors shrink-0"
                    >
                      <Save className="w-4 h-4 mr-1.5" />
                      저장하기
                    </button>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-gray-200/60 dark:border-gray-700/60 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] sm:text-xs text-gray-600 dark:text-gray-400">
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium">
                      총합 <strong className={analysis.isBalancedSum ? 'text-green-600 dark:text-green-400' : 'text-amber-600'}>{analysis.sum}</strong>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium">
                      홀짝 <strong className="text-gray-900 dark:text-gray-200">{analysis.oddCount}:{analysis.evenCount}</strong>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium">
                      고저 <strong className="text-gray-900 dark:text-gray-200">{analysis.lowCount}:{analysis.highCount}</strong>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium">
                      AC값 <strong className={analysis.isGoodAC ? 'text-blue-600 dark:text-blue-400' : 'text-amber-600'}>{analysis.acValue}</strong>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-medium">
                      연속쌍 <strong>{analysis.consecutivePairs}쌍</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fixed / Excluded Number Selection Card */}
      <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-6 mb-8 overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-4">
          <button
            type="button"
            onClick={() => setShowNumberFilters((prev) => !prev)}
            className="flex items-center text-left text-base sm:text-lg font-bold text-gray-900 dark:text-white"
          >
            <Settings2 className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>고정수 · 제외수 세부 설정</span>
            {showNumberFilters ? (
              <ChevronUp className="w-4 h-4 ml-1.5 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 ml-1.5 text-gray-400" />
            )}
          </button>
          <button onClick={resetSelection} className="text-xs sm:text-sm flex items-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors shrink-0">
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1" />
            초기화
          </button>
        </div>

        {showNumberFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-2 border-t border-gray-100 dark:border-gray-800">
            <div>
              <div className="flex justify-between items-end mb-2.5 sm:mb-3">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">고정수 포함 (최대 5개)</label>
                <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{included.length}개 선택됨</span>
              </div>
              <div className="grid grid-cols-7 sm:grid-cols-9 gap-1 sm:gap-1.5">
                {Array.from({ length: 45 }, (_, i) => i + 1).map(num => (
                  <button
                    key={`inc-${num}`}
                    onClick={() => toggleNumber(num, 'include')}
                    disabled={excluded.includes(num)}
                    className={cn(
                      "aspect-square w-full rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shadow-xs border",
                      included.includes(num)
                        ? getNumberColor(num) + ' border-transparent ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-gray-900 shadow-md'
                        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-2.5 sm:mb-3">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">제외수 설정</label>
                <span className="text-xs text-red-600 dark:text-red-400 font-medium">{excluded.length}개 선택됨</span>
              </div>
              <div className="grid grid-cols-7 sm:grid-cols-9 gap-1 sm:gap-1.5">
                {Array.from({ length: 45 }, (_, i) => i + 1).map(num => (
                  <button
                    key={`exc-${num}`}
                    onClick={() => toggleNumber(num, 'exclude')}
                    disabled={included.includes(num)}
                    className={cn(
                      "aspect-square w-full rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shadow-xs border",
                      excluded.includes(num)
                        ? getNumberColor(num) + " border-transparent ring-2 ring-red-500 ring-offset-1 dark:ring-offset-gray-900 opacity-80 shadow-md"
                        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 내 번호 직접 조합 정밀 진단기 */}
      <section className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-6 mb-8 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h2 className="text-lg sm:text-xl font-bold flex items-center text-gray-900 dark:text-white">
              <Activity className="w-5 h-5 mr-2 text-green-600 dark:text-green-400 shrink-0" />
              <span>내 번호 6개 조합 균형 진단기</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              직접 고른 6개 번호를 눌러 총합, AC값(산술적 복잡도), 홀짝·고저 비율 및 끝수 분포를 즉시 확인하세요.
            </p>
          </div>
          <button
            onClick={() => setInspectNumbers([])}
            className="self-start sm:self-center text-xs px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            선택 비우기 ({inspectNumbers.length}/6)
          </button>
        </div>

        <div className="grid grid-cols-9 sm:grid-cols-15 gap-1 sm:gap-1.5 mb-5">
          {Array.from({ length: 45 }, (_, i) => i + 1).map((num) => {
            const active = inspectNumbers.includes(num);
            return (
              <button
                key={`diag-${num}`}
                onClick={() => toggleInspectNumber(num)}
                className={cn(
                  "aspect-square w-full rounded-full flex items-center justify-center text-xs font-bold transition-all border",
                  active
                    ? getNumberColor(num) + " border-transparent ring-2 ring-green-600 ring-offset-1 dark:ring-offset-gray-900 shadow-sm"
                    : "bg-gray-50 dark:bg-gray-800/70 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                )}
              >
                {num}
              </button>
            );
          })}
        </div>

        {inspectNumbers.length === 6 ? (
          (() => {
            const report = analyzeCombination(inspectNumbers);
            return (
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-200/80 dark:border-gray-800">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {report.numbers.map((n) => (
                      <span
                        key={`rep-${n}`}
                        className={cn("w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-xs", getNumberColor(n))}
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs sm:text-sm font-bold px-3 py-1 rounded-lg bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300">
                    조합 균형 지수: {report.balanceScore} / 100점
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-center">
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">번호 총합</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.sum}</strong>
                    <span className={`block text-[10px] mt-0.5 ${report.isBalancedSum ? 'text-green-600' : 'text-amber-600'}`}>
                      {report.isBalancedSum ? '표준(100~170)' : '비표준 구간'}
                    </span>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">AC값 (복잡도)</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.acValue}</strong>
                    <span className={`block text-[10px] mt-0.5 ${report.isGoodAC ? 'text-green-600' : 'text-amber-600'}`}>
                      {report.isGoodAC ? '분산 양호(7~10)' : '규칙성 강함'}
                    </span>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">홀짝 비율</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.oddCount} : {report.evenCount}</strong>
                    <span className={`block text-[10px] mt-0.5 ${report.isBalancedOddEven ? 'text-green-600' : 'text-amber-600'}`}>
                      {report.isBalancedOddEven ? '균형 비율' : '한쪽 쏠림'}
                    </span>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">고저(22기준)</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.lowCount} : {report.highCount}</strong>
                    <span className={`block text-[10px] mt-0.5 ${report.isBalancedLowHigh ? 'text-green-600' : 'text-amber-600'}`}>
                      {report.isBalancedLowHigh ? '고저 균형' : '구간 편중'}
                    </span>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">끝수 합 / 중복</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.lastDigitSum} / 최대 {report.sameLastDigitMax}개</strong>
                    <span className="block text-[10px] text-gray-400 mt-0.5">동끝수 분포</span>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2.5 rounded-lg border border-gray-100 dark:border-gray-800">
                    <span className="text-[11px] text-gray-500 block">연속번호 쌍</span>
                    <strong className="text-sm text-gray-900 dark:text-white">{report.consecutivePairs}쌍</strong>
                    <span className="block text-[10px] text-gray-400 mt-0.5">연번 포함 수</span>
                  </div>
                </div>
              </div>
            );
          })()
        ) : (
          <div className="text-center py-4 bg-gray-50 dark:bg-gray-800/40 rounded-xl border border-dashed border-gray-200 dark:border-gray-700 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            번호를 <strong>{6 - inspectNumbers.length}개</strong> 더 선택하면 실시간 수학적 균형 분석 리포트가 표시됩니다.
          </div>
        )}
      </section>

      {/* 함께 이용하면 좋은 로또 정보 & 도구 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <Link
          to="/tax-calculator"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Calculator className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>당첨금 & 공동구매 계산기</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            최신 소득세법(200만 원 비과세, 22%/33% 누진세율) 반영 실수령액 및 N명 분배액 계산
          </p>
        </Link>

        <Link
          to="/statistics"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>확률·AC값·기대수익 분석</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            1/8,145,060 조합 공식, AC값 분포, 도박사의 오류 팩트체크 및 기대값 시뮬레이터
          </p>
        </Link>

        <Link
          to="/columns"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-amber-500 dark:hover:border-amber-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BookOpenCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>로또 데이터 심층 칼럼</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-amber-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            비너스 추첨기 공정성, 인기 패턴 회피 게임이론, 1등 세무·자산관리 로드맵 수록
          </p>
        </Link>

        <Link
          to="/guide"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>구매 & 수령 완벽 가이드</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            토요일 20시 마감 시간, 온·오프라인 구매 비교, 농협 본점 수령 절차 및 1년 시효
          </p>
        </Link>

        <Link
          to="/responsible-gaming"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-md transition-all group sm:col-span-2 lg:col-span-2"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>건전 복권 문화 & 과몰입 예방</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-teal-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            1회 10만 원 구매 한도 준수, 복권기금 42% 사회공헌 안내, 과몰입 자가진단 체크리스트 및 무료 상담(1336)
          </p>
        </Link>
      </div>

      {/* 로또 6/45 조합론 백서 & 실무 레퍼런스 */}
      <section className="mt-4 mb-8 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-gray-600 dark:text-gray-400 space-y-8 text-sm sm:text-base leading-relaxed">
        <header className="border-b border-gray-100 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            로또 6/45 조합론의 원리와 합리적 번호 구성 가이드
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            독립시행 확률의 원칙을 지키면서도 극단적 편향을 피하고 균형 잡힌 번호 조합을 만드는 수학적 기준을 안내합니다.
          </p>
        </header>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">
            1. 모든 조합의 확률은 1/8,145,060이지만 "분포"는 다릅니다
          </h3>
          <p className="mb-3">
            로또 추첨은 매 회차 독립시행으로 이루어지므로 [1, 2, 3, 4, 5, 6]과 무작위로 흩어진 6개 번호의 1등 당첨 확률은 수학적으로 동일합니다. 
            그러나 전체 8,145,060개 경우의 수를 통계적 지표로 분류하면, 대다수의 조합은 일정한 정규분포 중심 구간에 모이게 됩니다.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>번호 총합 (100 ~ 170 구간):</strong> 6개 숫자의 합이 평균(138) 근처인 100~170 사이에 놓이는 경우가 전체 조합 공간의 70% 이상을 차지합니다.
            </li>
            <li>
              <strong>홀짝·고저 균형 (2:4 ~ 4:2):</strong> 홀수와 짝수, 저번호(1~22)와 고번호(23~45)가 한쪽으로 6:0 치우치기보다 2:4~4:2 비율을 이루는 비중이 약 80%에 달합니다.
            </li>
            <li>
              <strong>AC값(산술적 복잡도 7 ~ 10):</strong> 숫자 간 차이의 다양성을 뜻하는 AC값이 7 이상인 조합은 등차수열 같은 인위적 패턴이 배제된 고른 분산 상태를 의미합니다.
            </li>
            <li>
              <strong>동시 당첨자 회피 전략:</strong> 1~31번(생일·날짜)에만 몰리거나 OMR 용지 일렬 패턴으로 찍으면, 우연히 1등이 되더라도 같은 번호를 고른 수십 명과 당첨금을 나눠야 하므로 실수령액이 급감합니다.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">
            2. 로또 6/45 번호대별 공식 색상 구간 및 특성
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-xs sm:text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/60">
                <tr>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">번호 구간</th>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">공식 색상</th>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">포함 개수</th>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">이론적 기대 비중</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="px-4 py-2.5 font-semibold">1번 ~ 10번</td>
                  <td className="px-4 py-2.5"><span className="inline-block w-3 h-3 rounded-full bg-yellow-500 mr-1.5 align-middle" />노랑</td>
                  <td className="px-4 py-2.5">10개</td>
                  <td className="px-4 py-2.5">22.2% (6개 중 약 1.33개)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">11번 ~ 20번</td>
                  <td className="px-4 py-2.5"><span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-1.5 align-middle" />파랑</td>
                  <td className="px-4 py-2.5">10개</td>
                  <td className="px-4 py-2.5">22.2% (6개 중 약 1.33개)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">21번 ~ 30번</td>
                  <td className="px-4 py-2.5"><span className="inline-block w-3 h-3 rounded-full bg-red-500 mr-1.5 align-middle" />빨강</td>
                  <td className="px-4 py-2.5">10개</td>
                  <td className="px-4 py-2.5">22.2% (6개 중 약 1.33개)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">31번 ~ 40번</td>
                  <td className="px-4 py-2.5"><span className="inline-block w-3 h-3 rounded-full bg-gray-500 mr-1.5 align-middle" />회색</td>
                  <td className="px-4 py-2.5">10개</td>
                  <td className="px-4 py-2.5">22.2% (6개 중 약 1.33개)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">41번 ~ 45번</td>
                  <td className="px-4 py-2.5"><span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-1.5 align-middle" />초록</td>
                  <td className="px-4 py-2.5">5개</td>
                  <td className="px-4 py-2.5">11.1% (6개 중 약 0.67개)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">3. 자주 묻는 질문 (FAQ)</h3>
          <div className="space-y-3">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 고정수와 제외수 기능은 어떻게 활용하면 좋나요?</strong>
              <p className="text-sm">A. 본인이 꼭 포함하고 싶은 행운 번호(최대 5개)를 고정수로 지정하고, 32~45번 구간 포함이나 직전 회차 중복 배제 등 개인 기준에 따라 제외수를 설정해 맞춤형 반자동·수동 조합을 빠르게 구성할 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 생성된 번호의 AC값은 몇 점이 이상적인가요?</strong>
              <p className="text-sm">A. 6개 숫자의 간격이 규칙적이지 않고 고르게 퍼질수록 AC값이 높아집니다. 전체 로또 조합의 약 79%가 AC 7~10 구간에 속하므로 7 이상이면 균형 잡힌 무작위 조합으로 볼 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 토요일 판매 마감 시간과 온라인 구매 한도는 어떻게 되나요?</strong>
              <p className="text-sm">A. 매주 토요일 오후 8시 00분에 판매가 마감되며 오후 8시 35분경 추첨이 진행됩니다. 오프라인 판매점은 1회 최대 10만 원, 동행복권 공식 웹사이트는 1회차당 1인 5,000원까지 구매할 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 유료 회원이나 VIP 예측 번호 서비스가 있나요?</strong>
              <p className="text-sm">A. 로또그래는 100% 무료로 운영되며 유료 결제나 당첨 보장 VIP 서비스 등을 일절 운영하지 않습니다. 로또는 독립시행이므로 유료 당첨 예측 사이트를 주의하시기 바랍니다.</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-500 leading-normal">
            * 면책 조항: 본 서비스는 기획재정부 복권위원회 및 동행복권(주)과 무관한 독립 무료 정보 플랫폼입니다. 생성 결과 및 통계 데이터는 수학적 참고 자료일 뿐 실제 당첨을 보장하지 않으며, 건전한 여가 범위 내에서 이용해 주시기 바랍니다.
          </p>
        </div>
      </section>

      <AdBanner />

      <RecommendedSites />
      
      <LottoAnimationModal 
        isOpen={isAnimationOpen} 
        onClose={handleAnimationClose} 
        combinations={pendingResults} 
      />
    </div>
  );
}
