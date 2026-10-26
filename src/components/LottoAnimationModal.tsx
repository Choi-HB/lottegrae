import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { cn, getNumberColor } from '../lib/utils';
import { X } from 'lucide-react';

interface LottoAnimationModalProps {
  isOpen: boolean;
  onClose: () => void;
  combinations: number[][]; // The generated combinations
}

export default function LottoAnimationModal({ isOpen, onClose, combinations }: LottoAnimationModalProps) {
  const [stage, setStage] = useState<'mixing' | 'drawing' | 'done'>('mixing');
  const [drawnCombinations, setDrawnCombinations] = useState<number[][]>([]);
  const [currentDrawnBalls, setCurrentDrawnBalls] = useState<number[]>([]);
  
  useEffect(() => {
    if (isOpen) {
      setStage('mixing');
      setDrawnCombinations([]);
      setCurrentDrawnBalls([]);
      
      // Stage 1: Mixing for 1.5 seconds
      const mixTimer = setTimeout(() => {
        setStage('drawing');
      }, 1500);
      
      return () => clearTimeout(mixTimer);
    }
  }, [isOpen]);

  useEffect(() => {
    let isActive = true;

    const runAnimation = async () => {
      if (stage !== 'drawing' || combinations.length === 0) return;

      for (let cIdx = 0; cIdx < combinations.length; cIdx++) {
        const combo = combinations[cIdx];
        
        for (let bIdx = 0; bIdx < 6; bIdx++) {
          if (!isActive) return;
          const ball = combo[bIdx];
          setCurrentDrawnBalls(prev => [...prev, ball]);
          await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        if (!isActive) return;
        setDrawnCombinations(prev => [...prev, combo]);
        setCurrentDrawnBalls([]);
      }
      
      if (!isActive) return;
      await new Promise(resolve => setTimeout(resolve, 500));
      if (isActive) {
        setStage('done');
      }
    };

    runAnimation();

    return () => {
      isActive = false;
    };
  }, [stage, combinations]);

  // Generate some dummy balls for the mixing animation
  const [mixingBalls] = useState(() => Array.from({ length: 15 }, (_, i) => ({
    id: i,
    num: Math.floor(Math.random() * 45) + 1,
    xValues: [(Math.random() - 0.5) * 150, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 150],
    yValues: [(Math.random() - 0.5) * 150, (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 150],
    duration: 1 + Math.random(),
  })));

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-md p-5 sm:p-6 shadow-2xl overflow-y-auto overflow-x-hidden max-h-[90vh] relative flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {stage === 'done' && (
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800 dark:hover:text-white rounded-full">
               <X className="w-5 h-5" />
             </button>
          )}

          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            {stage === 'mixing' ? '번호를 섞고 있습니다...' : stage === 'drawing' ? '번호 추첨 중...' : '추첨 완료!'}
          </h2>

          {/* Machine Area */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 bg-gray-100 dark:bg-gray-800 rounded-full border-4 border-gray-300 dark:border-gray-700 shadow-inner flex items-center justify-center mb-8 overflow-hidden">
             {/* Mixing Balls Animation */}
             {stage !== 'done' && mixingBalls.map((ball) => (
                <motion.div
                  key={ball.id}
                  className={cn(
                    "absolute w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-md",
                    getNumberColor(ball.num)
                  )}
                  animate={{
                    x: ball.xValues,
                    y: ball.yValues,
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: ball.duration,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  {ball.num}
                </motion.div>
             ))}
             
             {/* Base/Hole in the machine */}
             <div className="absolute bottom-0 w-16 h-8 bg-gray-800 dark:bg-gray-950 rounded-t-full border-t-2 border-gray-700"></div>
          </div>

          {/* Drawn Balls */}
          <div className="flex flex-col gap-3 items-center w-full mt-2 px-1 sm:px-2">
            {drawnCombinations.map((combo, cIdx) => (
              <motion.div
                key={`combo-${cIdx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-1.5 sm:gap-2 justify-center"
              >
                {(combo || []).map((num, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-md border-2",
                      getNumberColor(num)
                    )}
                  >
                    {num}
                  </div>
                ))}
              </motion.div>
            ))}
            
            {stage === 'drawing' && (
              <motion.div
                key="current-combo"
                className="flex gap-1.5 sm:gap-2 justify-center h-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                  {currentDrawnBalls.map((num, idx) => (
                    <motion.div
                      key={`current-${idx}`}
                      initial={{ y: -50, scale: 0, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      className={cn(
                        "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold shadow-lg border-2",
                        getNumberColor(num)
                      )}
                    >
                      {num}
                    </motion.div>
                  ))}
                </motion.div>
              )}
          </div>
          
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            {stage === 'done' ? '결과가 모두 생성되었습니다.' : '잠시만 기다려주세요.'}
          </p>

          {stage === 'done' && (
            <button
              onClick={onClose}
              className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm"
            >
              결과 확인하기
            </button>
          )}
      </div>
    </div>
  );
}
