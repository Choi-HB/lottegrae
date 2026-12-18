import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { Menu, X, User as UserIcon, LogOut, Sun, Moon, Dices, BarChart3, Save, Calculator, BookOpen, BookOpenCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { useToast } from '../hooks/useToast';
import logoImage from '../assets/images/logo.jpg';

export default function Header() {
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { showToast } = useToast();

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider).catch(error => {
        console.error("Login failed:", error);
        showToast(`로그인 실패: ${error.message}`, 'error');
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const navLinks = [
    { to: '/', label: '번호 생성', icon: <Dices className="w-4 h-4 mr-1.5" /> },
    { to: '/tax-calculator', label: '당첨금 계산기', icon: <Calculator className="w-4 h-4 mr-1.5" /> },
    { to: '/statistics', label: '확률·통계', icon: <BarChart3 className="w-4 h-4 mr-1.5" /> },
    { to: '/columns', label: '심층 칼럼', icon: <BookOpenCheck className="w-4 h-4 mr-1.5" /> },
    { to: '/guide', label: '이용 가이드', icon: <BookOpen className="w-4 h-4 mr-1.5" /> },
    { to: '/my-numbers', label: '저장된 번호', icon: <Save className="w-4 h-4 mr-1.5" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-800 dark:text-green-500 shrink-0">
          <img src={logoImage} alt="로또그래 로고" className="w-8 h-8 rounded-lg object-cover shadow-sm" />
          <span>로또그래</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 transition-colors">
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
            title={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          
          <div className="hidden lg:block">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.displayName}</span>
                <button onClick={handleLogout} className="flex items-center text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-1.5 rounded-md transition-colors">
                  <LogOut className="w-4 h-4 mr-2" />
                  로그아웃
                </button>
              </div>
            ) : (
              <button onClick={handleLogin} className="flex items-center text-sm font-medium bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md transition-colors shadow-sm">
                <UserIcon className="w-4 h-4 mr-2" />
                로그인
              </button>
            )}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-gray-700 dark:text-gray-300" aria-label="메뉴 열기">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="flex flex-col px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setIsMenuOpen(false)} className="flex items-center text-base font-medium text-gray-700 dark:text-gray-300 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md">
                {link.icon}
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              {user ? (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.displayName}</span>
                  <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="flex items-center text-sm font-medium text-red-600 dark:text-red-400 p-2">
                    <LogOut className="w-4 h-4 mr-2" />
                    로그아웃
                  </button>
                </div>
              ) : (
                <button onClick={() => { handleLogin(); setIsMenuOpen(false); }} className="flex w-full justify-center items-center text-sm font-medium bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-lg shadow-sm transition-colors">
                  <UserIcon className="w-4 h-4 mr-2" />
                  Google 로그인
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
