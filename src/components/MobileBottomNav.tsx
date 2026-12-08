import { Link, useLocation } from 'react-router-dom';
import { Dices, Calculator, BarChart3, BookOpenCheck, BookOpen, Save } from 'lucide-react';
import { cn } from '../lib/utils';

const NAV_ITEMS = [
  { to: '/', label: '번호생성', icon: Dices },
  { to: '/tax-calculator', label: '당첨금', icon: Calculator },
  { to: '/statistics', label: '통계', icon: BarChart3 },
  { to: '/columns', label: '칼럼', icon: BookOpenCheck },
  { to: '/guide', label: '가이드', icon: BookOpen },
  { to: '/my-numbers', label: '보관함', icon: Save },
];

export default function MobileBottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="모바일 하단 고정 메뉴"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-6 h-15 max-w-lg mx-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors px-0.5',
                isActive
                  ? 'text-green-700 dark:text-green-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
              )}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-green-600 dark:bg-green-400" />
              )}
              <span
                className={cn(
                  'p-1 rounded-lg transition-colors',
                  isActive && 'bg-green-50 dark:bg-green-950/60'
                )}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="leading-none whitespace-nowrap">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
