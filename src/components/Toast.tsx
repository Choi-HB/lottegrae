import { useToast } from '../hooks/useToast';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Toast() {
  const { message, type } = useToast();

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={cn(
            "fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-2 px-5 py-3 rounded-full shadow-lg font-medium text-sm transition-colors",
            type === 'success' ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900" :
            type === 'error' ? "bg-red-50 text-red-600 border border-red-200 dark:bg-red-900/50 dark:border-red-800 dark:text-red-200" :
            "bg-blue-50 text-blue-600 border border-blue-200 dark:bg-blue-900/50 dark:border-blue-800 dark:text-blue-200"
          )}
        >
          {type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-400 dark:text-green-500" />}
          {type === 'error' && <XCircle className="w-5 h-5" />}
          {type === 'info' && <Info className="w-5 h-5" />}
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
