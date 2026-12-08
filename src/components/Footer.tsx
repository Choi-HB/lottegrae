import { Link } from 'react-router-dom';
import { Mail, Sparkles, ExternalLink } from 'lucide-react';
import logoImage from '../assets/images/logo.jpg';

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: About Platform */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-800 dark:text-green-500 mb-3">
              <img src={logoImage} alt="로또그래 로고" className="w-7 h-7 rounded-lg object-cover shadow-sm" />
              <span>로또그래</span>
            </Link>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              로또그래는 통계적 확률과 균형 필터를 기반으로 스마트한 번호 조합과 종합 정보(당첨금 계산기, 통계 분석, 구매 가이드)를 무료로 제공하는 웹 플랫폼입니다.
            </p>
            <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                <span>문의: </span>
                <a href="mailto:lottograe@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                  lottograe@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Col 2: Tools & Services */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              핵심 서비스
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  로또 번호 자동 생성기
                </Link>
              </li>
              <li>
                <Link to="/tax-calculator" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  당첨금 계산기 (실수령액)
                </Link>
              </li>
              <li>
                <Link to="/statistics" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  확률 및 통계 심층 분석
                </Link>
              </li>
              <li>
                <Link to="/my-numbers" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  내 번호 보관함
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Information & Guides */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              이용 안내 & 리포트
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/columns" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  로또 데이터 심층 칼럼
                </Link>
              </li>
              <li>
                <Link to="/guide" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  로또 6/45 구매·수령 가이드
                </Link>
              </li>
              <li>
                <Link to="/responsible-gaming" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  건전 복권 문화 & 과몰입 예방
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  로또그래 소개 및 운영 철학
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Policy & Legal */}
          <div>
            <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              운영 정책 & 법적 고지
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  서비스 이용약관
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors font-medium">
                  개인정보처리방침
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-gray-400 dark:text-gray-500 leading-normal">
                본 서비스는 당첨을 보장하지 않으며 복권 구매에 따른 모든 책임은 본인에게 있습니다.
              </li>
            </ul>
          </div>
        </div>

        {/* Recommended Family Sites */}
        <div className="pt-6 pb-2 mb-8 border-t border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 bg-gray-50/70 dark:bg-gray-800/40 p-3.5 sm:p-4 rounded-xl border border-gray-100 dark:border-gray-800 text-xs overflow-hidden">
            <div className="flex items-center gap-1.5 font-bold text-gray-700 dark:text-gray-300 shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>추천 패밀리 사이트</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              <a
                href="https://yaongtrans.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 transition-all font-medium text-[11px] sm:text-xs shadow-xs"
              >
                <span>고양이 음성 분석실</span>
                <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
              </a>
              <a
                href="https://personalcolor-ao0.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 transition-all font-medium text-[11px] sm:text-xs shadow-xs max-w-full"
              >
                <span className="truncate max-w-[260px] sm:max-w-none">AI진단 내 얼굴에 가장 어울리는 인생 컬러찾기</span>
                <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
              </a>
              <a
                href="https://billiards-efv.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 transition-all font-medium text-[11px] sm:text-xs shadow-xs"
              >
                <span>당구 매니아</span>
                <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
              </a>
              <a
                href="https://product-bakone.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 transition-all font-medium text-[11px] sm:text-xs shadow-xs"
              >
                <span>해외배경 사진찍기</span>
                <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
              </a>
              <a
                href="https://seoulmarket-es1.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 transition-all font-medium text-[11px] sm:text-xs shadow-xs"
              >
                <span>서울전통시장 구경하기</span>
                <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom banner note */}
        <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} <strong>로또그래 (LottoGrae)</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500">
            <span>독립 무료 로또 정보 웹사이트</span>
            <span>•</span>
            <span>중독 예방 상담: 국번없이 1336</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
