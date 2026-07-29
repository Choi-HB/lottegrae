import { Link } from 'react-router-dom';
import { Dices } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-gray-900 dark:text-white mb-4">
              <Dices className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span>로또그래</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              로또그래는 고정수, 제외수, 다양한 패턴 필터를 활용하여 최적의 로또 번호를 무료로 추천하고 생성해 주는 서비스입니다. 건강한 여가 생활로서의 복권 문화를 지향합니다.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">주요 기능</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">로또 번호 자동 생성</Link></li>
              <li><Link to="/my-numbers" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">나만의 번호 저장 관리</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider">이용 안내 및 정책</h3>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-500 dark:text-gray-400">본 사이트의 분석 및 생성 결과는 당첨을 보장하지 않으며, 구매 책임은 사용자에게 있습니다.</span></li>
              <li><Link to="/terms" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">이용약관</Link></li>
              <li><Link to="/privacy" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">개인정보처리방침</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} 로또그래. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-600">
            동행복권과 관련없는 독립적인 로또 번호 생성 서비스입니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
