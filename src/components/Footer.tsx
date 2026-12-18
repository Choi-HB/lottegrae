import { Link } from 'react-router-dom';
import { Mail, Sparkles, ExternalLink, Cat, Palette, Target, Camera, ShoppingBag } from 'lucide-react';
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
                <Link to="/faq" className="text-gray-600 dark:text-gray-400 hover:text-green-700 dark:hover:text-green-400 transition-colors">
                  로또 자주 묻는 질문 (FAQ)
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
          <div className="bg-gray-50/80 dark:bg-gray-800/40 p-4 rounded-2xl border border-gray-200/70 dark:border-gray-800 overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5 font-bold text-gray-800 dark:text-gray-200 text-xs sm:text-sm">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>추천 패밀리 사이트</span>
              </div>
              <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500">파트너 서비스</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2">
              {[
                {
                  name: '고양이 음성 분석실',
                  url: 'https://yaongtrans.pages.dev/',
                  icon: <Cat className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />,
                  badgeBg: 'bg-amber-50 dark:bg-amber-900/30',
                },
                {
                  name: 'AI진단 내 얼굴에 가장 어울리는 인생 컬러찾기',
                  url: 'https://personalcolor-ao0.pages.dev/',
                  icon: <Palette className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />,
                  badgeBg: 'bg-rose-50 dark:bg-rose-900/30',
                },
                {
                  name: '당구 매니아',
                  url: 'https://billiards-efv.pages.dev/',
                  icon: <Target className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />,
                  badgeBg: 'bg-green-50 dark:bg-green-900/30',
                },
                {
                  name: '해외배경 사진찍기',
                  url: 'https://product-bakone.pages.dev/',
                  icon: <Camera className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />,
                  badgeBg: 'bg-blue-50 dark:bg-blue-900/30',
                },
                {
                  name: '서울전통시장 구경하기',
                  url: 'https://seoulmarket-es1.pages.dev/',
                  icon: <ShoppingBag className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />,
                  badgeBg: 'bg-orange-50 dark:bg-orange-900/30',
                },
              ].map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between lg:justify-start gap-2 px-3 py-2.5 lg:py-1.5 rounded-xl lg:rounded-lg bg-white dark:bg-gray-900/90 border border-gray-200/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-200 hover:text-green-700 dark:hover:text-green-400 hover:border-green-500 dark:hover:border-green-600 hover:shadow-xs transition-all font-medium text-xs group"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className={`w-6 h-6 lg:w-5 lg:h-5 rounded-md ${site.badgeBg} flex items-center justify-center shrink-0`}>
                      {site.icon}
                    </span>
                    <span className="leading-snug break-keep">{site.name}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 shrink-0 transition-colors" />
                </a>
              ))}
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
