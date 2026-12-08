import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { Trash2, Loader2, Save, LogIn, LogOut } from 'lucide-react';
import { cn, getNumberColor } from '../lib/utils';
import { format } from 'date-fns';
import { useToast } from '../hooks/useToast';
import SeoHead from '../components/SeoHead';

interface SavedCombination {
  id: string;
  numbers: number[];
  createdAt: any; // Firebase Timestamp
}

export default function MyNumbers() {
  const { user, loading } = useAuth();
  const [combinations, setCombinations] = useState<SavedCombination[]>([]);
  const [isFetching, setIsFetching] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (!user) {
      setCombinations([]);
      setIsFetching(false);
      return;
    }

    setIsFetching(true);
    const fetchNumbers = async () => {
      try {
        const q = query(collection(db, `users/${user.uid}/savedCombinations`), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data: SavedCombination[] = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() } as SavedCombination);
        });
        setCombinations(data);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, `users/${user.uid}/savedCombinations`);
      } finally {
        setIsFetching(false);
      }
    };

    fetchNumbers();
  }, [user]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    setIsLoggingIn(true);
    try {
      await signInWithPopup(auth, provider);
      showToast('로그인되었습니다.', 'success');
    } catch (error: any) {
      if (error?.code !== 'auth/popup-closed-by-user') {
        showToast(`로그인 실패: ${error?.message || '다시 시도해주세요.'}`, 'error');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    showToast('로그아웃되었습니다.', 'info');
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    
    try {
      await deleteDoc(doc(db, `users/${user.uid}/savedCombinations`, id));
      setCombinations(prev => prev.filter(c => c.id !== id));
      showToast('삭제되었습니다.', 'success');
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}/savedCombinations/${id}`);
      showToast('삭제에 실패했습니다.', 'error');
    }
  };

  if (loading || isFetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <SeoHead path="/my-numbers" />
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full max-w-md mx-auto py-12 sm:py-16 px-4">
        <SeoHead path="/my-numbers" />
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400 flex items-center justify-center mx-auto mb-4">
            <Save className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
            내 번호 보관함
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
            Google 계정으로 로그인하면 생성한 로또 번호 조합을 클라우드에 저장하고 PC·모바일 어디서나 확인할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-bold rounded-xl shadow-sm transition-colors text-sm sm:text-base"
          >
            {isLoggingIn ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <LogIn className="w-5 h-5" />
            )}
            <span>{isLoggingIn ? '로그인 중...' : 'Google 계정으로 바로 로그인'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-6 sm:py-8 px-3.5 sm:px-6 overflow-hidden">
      <SeoHead path="/my-numbers" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Save className="w-6 h-6 mr-2 text-green-700 dark:text-green-400" />
            내 저장 번호
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            {user.displayName || user.email} 님의 저장된 로또 번호 조합 ({combinations.length}건)
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs sm:text-sm font-semibold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>로그아웃</span>
        </button>
      </div>

      {combinations.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">저장된 번호가 없습니다.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {combinations.map(comb => (
            <div key={comb.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-xl">
              <div className="mb-4 sm:mb-0 w-full">
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  {format(comb.createdAt?.toDate ? comb.createdAt.toDate() : (comb.createdAt || Date.now()), 'yyyy년 MM월 dd일 HH:mm')}
                </div>
                <div className="flex flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2">
                  {(comb.numbers || []).map((num, i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center text-xs sm:text-sm md:text-base font-bold shadow-sm shrink-0",
                        getNumberColor(num)
                      )}
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => handleDelete(comb.id)}
                className="w-full sm:w-auto flex items-center justify-center px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-sm font-medium transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-2 sm:mr-0" />
                <span className="sm:hidden">삭제하기</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
