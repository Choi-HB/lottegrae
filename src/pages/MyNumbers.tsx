import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { Trash2, Loader2, Save } from 'lucide-react';
import { cn } from '../lib/utils';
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
  const { showToast } = useToast();

  useEffect(() => {
    if (!user) {
      setIsFetching(false);
      return;
    }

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

  const getNumberColor = (num: number) => {
    if (num <= 10) return 'bg-yellow-500 text-white';
    if (num <= 20) return 'bg-blue-500 text-white';
    if (num <= 30) return 'bg-red-500 text-white';
    if (num <= 40) return 'bg-gray-500 text-white';
    return 'bg-green-500 text-white';
  };

  if (loading || isFetching) {
    return (
      <div className="flex justify-center items-center h-64">
        <SeoHead path="/my-numbers" />
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <SeoHead path="/my-numbers" />
        <Save className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">내 번호 보관함 - 로그인이 필요합니다</h1>
        <p className="text-gray-500 dark:text-gray-400">내 번호를 저장하고 관리하려면 로그인해주세요.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-6 sm:py-8 px-3.5 sm:px-6 overflow-hidden">
      <SeoHead path="/my-numbers" />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Save className="w-6 h-6 mr-2 text-blue-600 dark:text-blue-400" />
          내 저장 번호
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">저장된 로또 번호 조합을 확인하세요.</p>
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
