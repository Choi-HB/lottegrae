import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Dices, Check, X, RotateCcw, Save, Trash2, Settings2, Calculator, BarChart3, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react';
import { cn, getNumberColor } from '../lib/utils';
import LottoAnimationModal from '../components/LottoAnimationModal';
import AdBanner from '../components/AdBanner';
import RecommendedSites from '../components/RecommendedSites';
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
  const { showToast } = useToast();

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
    <div className="w-full max-w-4xl mx-auto py-6 sm:py-8 px-3.5 sm:px-6 overflow-hidden">
      
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 tracking-tight">당첨을 향한 스마트한 선택</h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">데이터 기반 분석과 다양한 패턴으로 나만의 로또 번호를 생성하세요.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-6 mb-8 overflow-hidden">
        <div className="flex items-center justify-between mb-5 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-bold flex items-center text-gray-900 dark:text-white">
            <Settings2 className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>생성 옵션 설정</span>
          </h2>
          <button onClick={resetSelection} className="text-xs sm:text-sm flex items-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1" />
            초기화
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div>
            <div className="flex justify-between items-end mb-2.5 sm:mb-3">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">고정수 포함 (최대 5개)</label>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{included.length}개 선택됨</span>
            </div>
            <div className="grid grid-cols-7 sm:grid-cols-9 gap-1 sm:gap-1.5 sm:gap-2">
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
            <div className="grid grid-cols-7 sm:grid-cols-9 gap-1 sm:gap-1.5 sm:gap-2">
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

        <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <div className="flex-1 sm:w-44">
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">패턴 설정</label>
              <select
                value={pattern}
                onChange={(e) => setPattern(e.target.value as PatternType)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 sm:p-2.5"
              >
                <option value="random">완전 랜덤</option>
                <option value="even_odd">홀짝 균형 (2:4 ~ 4:2)</option>
                <option value="sum_range">합계 구간 (100 ~ 170)</option>
                <option value="consecutive">연속 번호 포함</option>
              </select>
            </div>
            <div className="flex-1 sm:w-28">
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">생성 개수</label>
              <select
                value={generatedCount}
                onChange={(e) => setGeneratedCount(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-xs sm:text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 sm:p-2.5"
              >
                {[1, 5, 10].map(n => (
                  <option key={n} value={n}>{n}개</option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={generateLotto}
            className="w-full sm:w-auto flex items-center justify-center px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm"
          >
            <Dices className="w-5 h-5 mr-2 shrink-0" />
            <span>번호 생성하기</span>
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-6 mb-8 overflow-hidden">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">생성 결과</h3>
          <div className="space-y-3 sm:space-y-4">
            {results.map((comb, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-center justify-between p-3 sm:p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 gap-3 w-full overflow-hidden">
                <div className="flex flex-nowrap gap-1.5 sm:gap-2 justify-center items-center w-full sm:w-auto overflow-x-auto py-1">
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
            ))}
          </div>
        </div>
      )}

      {/* 함께 이용하면 좋은 로또 정보 & 도구 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link
          to="/tax-calculator"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Calculator className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>당첨금 계산기</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            2026년 최신 소득세법 반영, 로또 당첨금 실수령액 및 세금 즉시 계산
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
            <span>확률 & 통계 분석</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            1/8,145,060 수학 공식, 도박사의 오류 진실, 홀짝·합계 분포 차트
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
            <span>구매 & 수령 가이드</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            토요일 20시 마감 시간, 1등 농협 본점 방문 수령 절차 및 1년 시효
          </p>
        </Link>

        <Link
          to="/responsible-gaming"
          className="p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-teal-500 dark:hover:border-teal-500 hover:shadow-md transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white text-base flex items-center justify-between">
            <span>건전 복권 문화</span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-teal-500 transition-colors" />
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            1회 10만 원 구매 한도 준수, 과몰입 자가진단 및 1336 상담 안내
          </p>
        </Link>
      </div>

      {/* SEO 및 구글 애드센스 승인을 위한 텍스트 콘텐츠 (사이트 설명) - 대폭 확장 */}
      <section className="mt-4 mb-8 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-gray-600 dark:text-gray-400 space-y-6 text-sm sm:text-base leading-relaxed">
        <header className="mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">로또그래 - 무료 로또 번호 자동 생성기 완벽 활용 가이드</h2>
          <p className="text-gray-500 dark:text-gray-400">
            당첨 확률을 높이는 전략적인 로또 번호 추출 방법과 통계 기반 패턴 분석을 제공합니다.
          </p>
        </header>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">1. 로또그래란 무엇인가요?</h3>
          <p>
            <strong>로또그래</strong>는 단순한 무작위 난수 생성을 넘어, 사용자가 직접 번호 조합에 개입할 수 있는 <strong>스마트 로또 번호 자동 생성기</strong>입니다. 
            매주 로또를 구매하시면서 어떤 번호를 선택할지 고민되신다면, 로또그래의 다양한 필터와 고정수/제외수 기능을 활용하여 나만의 최적화된 로또 조합을 만들어보세요. 
            완전 무료로 제공되며, 구글 계정과 연동하여 나만의 특별한 번호를 클라우드에 안전하게 보관할 수 있습니다.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">2. 고정수와 제외수 설정 전략</h3>
          <p className="mb-2">
            전문가들이 로또 분석 시 가장 중요하게 생각하는 요소가 바로 <strong>고정수</strong>와 <strong>제외수</strong>입니다.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>고정수 (최대 5개):</strong> 꿈에서 본 번호나 이번 주에 무조건 나올 것 같은 강한 예감이 드는 번호가 있다면 고정수로 지정하세요. 지정된 번호는 모든 생성 결과에 반드시 포함됩니다.
            </li>
            <li>
              <strong>제외수:</strong> 최근 5주간 연속으로 출현했거나, 본인만의 분석 통계에 따라 '이번 회차에는 절대 나오지 않을 것 같다'고 판단되는 번호들을 제외수로 지정하세요. 제외수는 난수 생성 범위에서 완전히 배제되므로 불필요한 조합을 줄이는 데 핵심적인 역할을 합니다.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">3. 확률을 높이는 패턴 필터 분석</h3>
          <p className="mb-2">
            역대 로또 당첨 번호들을 분석해보면, 특정 패턴을 그리는 경우가 많습니다. 로또그래는 이러한 통계적 확률을 기반으로 세 가지 강력한 패턴 필터를 제공합니다.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>홀짝 균형 (2:4 ~ 4:2 비율):</strong> 역대 로또 당첨 번호의 가장 흔한 홀짝 비율은 3:3, 2:4, 4:2 입니다. 극단적인 6:0이나 0:6 비율은 당첨 확률이 극히 낮습니다. 이 필터를 사용하면 가장 당첨 확률이 높은 홀짝 밸런스를 유지한 번호만 추출합니다.
            </li>
            <li>
              <strong>합계 구간 (100 ~ 170):</strong> 6개 당첨 번호의 합을 구해보면, 주로 120에서 160 사이에 위치하는 경우가 전체의 약 70% 이상을 차지합니다. 총합이 100~170 사이인 안정적인 구간의 번호만 필터링하여 생성해줍니다.
            </li>
            <li>
              <strong>연속 번호 포함:</strong> '14, 15'나 '31, 32'처럼 연속된 숫자가 포함되어 당첨되는 회차가 전체의 절반이 넘습니다. 연속된 숫자를 강제로 1쌍 이상 포함하도록 하는 유용한 패턴 필터입니다.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">4. 로또그래 자주 묻는 질문 (FAQ)</h3>
          <div className="space-y-4">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 생성된 번호를 저장할 수 있나요?</strong>
              <p className="text-sm">A. 네, 우측 상단의 구글 로그인을 진행하시면 번호 옆에 '저장하기' 버튼이 활성화됩니다. 저장된 번호는 상단 '저장된 번호' 메뉴에서 회차별로 확인할 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 모바일에서도 잘 작동하나요?</strong>
              <p className="text-sm">A. 로또그래는 반응형 웹으로 제작되어 PC, 스마트폰, 태블릿 등 어떤 환경에서도 최적화된 화면과 애니메이션을 제공합니다.</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
              <strong className="block text-gray-800 dark:text-gray-200 mb-1">Q. 서비스 이용 요금이 있나요?</strong>
              <p className="text-sm">A. 완전 무료 서비스입니다. 어떠한 형태의 유료 결제나 회원 가입비도 요구하지 않습니다.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-500 leading-normal">
            * 면책 조항: 본 '로또그래' 서비스에서 제공하는 번호 조합은 통계적 확률과 수학적 난수 알고리즘에 기반한 결과물일 뿐, 로또 1등 당첨을 어떠한 경우에도 절대적으로 보장하지 않습니다. 
            생성된 번호를 구매하는 것은 전적으로 사용자의 본인 판단과 책임 하에 이루어져야 합니다. 과도한 복권 구매를 지양하시고, 일주일의 소소한 즐거움과 건전한 레저 활동으로만 즐기시길 권장합니다.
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
