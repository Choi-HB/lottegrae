import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Dices, Check, X, RotateCcw, Save, Trash2, Settings2 } from 'lucide-react';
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
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">당첨을 향한 스마트한 선택</h1>
        <p className="text-gray-600 dark:text-gray-400">데이터 기반 분석과 다양한 패턴으로 나만의 로또 번호를 생성하세요.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center text-gray-900 dark:text-white">
            <Settings2 className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" />
            생성 옵션 설정
          </h2>
          <button onClick={resetSelection} className="text-sm flex items-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
            <RotateCcw className="w-4 h-4 mr-1" />
            초기화
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">고정수 포함 (최대 5개)</label>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{included.length}개 선택됨</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 45 }, (_, i) => i + 1).map(num => (
                <button
                  key={`inc-${num}`}
                  onClick={() => toggleNumber(num, 'include')}
                  disabled={excluded.includes(num)}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all shadow-sm border",
                    included.includes(num)
                      ? getNumberColor(num) + ' border-transparent scale-110'
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                  )}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">제외수 설정</label>
              <span className="text-xs text-red-600 dark:text-red-400 font-medium">{excluded.length}개 선택됨</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 45 }, (_, i) => i + 1).map(num => (
                <button
                  key={`exc-${num}`}
                  onClick={() => toggleNumber(num, 'exclude')}
                  disabled={included.includes(num)}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all shadow-sm border",
                    excluded.includes(num)
                      ? "bg-red-100 dark:bg-red-900/50 border-red-500 text-red-600 dark:text-red-400 scale-110"
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed"
                  )}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none">
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">패턴 설정</label>
              <select
                value={pattern}
                onChange={(e) => setPattern(e.target.value as PatternType)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
              >
                <option value="random">완전 랜덤</option>
                <option value="even_odd">홀짝 균형 (2:4 ~ 4:2)</option>
                <option value="sum_range">합계 구간 (100 ~ 170)</option>
                <option value="consecutive">연속 번호 포함 (예: 14, 15)</option>
              </select>
            </div>
            <div className="flex-1 sm:flex-none">
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">생성 개수</label>
              <select
                value={generatedCount}
                onChange={(e) => setGeneratedCount(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
              >
                {[1, 5, 10].map(n => (
                  <option key={n} value={n}>{n}개</option>
                ))}
              </select>
            </div>
          </div>
          
          <button
            onClick={generateLotto}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm"
          >
            <Dices className="w-5 h-5 mr-2" />
            번호 생성하기
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">생성 결과</h3>
          <div className="space-y-4">
            {results.map((comb, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="flex gap-2 mb-3 sm:mb-0">
                  {(comb || []).map((num, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base font-bold shadow-sm",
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
                  className="w-full sm:w-auto flex items-center justify-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
                >
                  <Save className="w-4 h-4 mr-2" />
                  저장하기
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SEO 및 구글 애드센스 승인을 위한 텍스트 콘텐츠 (사이트 설명) */}
      <section className="mt-4 mb-8 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-gray-600 dark:text-gray-400 space-y-4 text-sm sm:text-base">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">로또그래 - 무료 로또 번호 생성기 활용 가이드</h2>
        <p>
          <strong>로또그래</strong>는 단순한 랜덤 번호 추출을 넘어, 사용자가 직접 참여하여 최적의 조합을 만들 수 있는 <strong>무료 로또 번호 자동 생성기</strong>입니다. 다양한 패턴 알고리즘을 통해 번호를 제안합니다.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">1. 고정수 및 제외수 설정의 중요성</h3>
        <p>
          이번 주에 꼭 나올 것 같은 번호가 있다면 <strong>고정수</strong>로 최대 5개까지 지정해 보세요. 반대로 확실하게 나오지 않을 것 같은 번호는 <strong>제외수</strong>로 설정하여 생성 범위에서 완전 배제할 수 있습니다. 이를 통해 불필요한 조합 비용을 줄이고 원하는 번호 위주로 결과를 얻을 수 있어 매우 효과적입니다.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">2. 맞춤형 패턴 분석 필터</h3>
        <p>
          로또 당첨 번호에는 종종 일정한 패턴이 나타납니다. 로또그래에서는 <strong>홀짝 균형(2:4 ~ 4:2 비율)</strong>, <strong>합계 구간(100~170)</strong>, <strong>연속 번호 포함</strong> 등 주요 패턴을 필터로 제공하여 더욱 정교한 번호 추출을 돕습니다.
        </p>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">3. 번호 저장 기능</h3>
        <p>
          생성된 번호 조합은 구글 로그인을 통해 안전하게 클라우드에 저장하고 '내 번호 저장' 메뉴에서 언제든 관리할 수 있습니다. 로또그래를 통해 현명한 조합을 시작하세요.
        </p>
        <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            * 본 서비스에서 제공하는 번호 조합은 통계적 확률과 수학적 랜덤 로직에 기반한 추천일 뿐, 로또 1등 당첨을 절대적으로 보장하지는 않습니다. 과도한 복권 구매를 지양하고 소소한 즐거움과 건전한 레저로 즐기시길 바랍니다.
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
