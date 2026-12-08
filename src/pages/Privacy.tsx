import { Shield, Lock, Eye, Mail } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function Privacy() {
  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/privacy" />
      <div className="flex items-center gap-3 mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">개인정보처리방침</h1>
      </div>
      
      <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-8 text-sm sm:text-base leading-relaxed">
        <p className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50 text-blue-900 dark:text-blue-200">
          로또그래(이하 "서비스")는 이용자의 개인정보 및 프라이버시를 매우 중요하게 여기며, 「개인정보 보호법」 및 관계 법령을 준수합니다. 본 방침은 서비스가 수집하는 정보, 그 이용 목적, 그리고 Google AdSense 광고 및 쿠키 운영에 관한 정책을 상세히 설명합니다.
        </p>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            1. 수집하는 개인정보 항목 및 수집 방법
          </h2>
          <p className="mb-2">본 서비스는 회원의 원활한 번호 저장 및 기기간 동기화 편의를 위해 최소한의 정보만을 처리합니다.</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>수집 방법:</strong> Google OAuth 2.0 소셜 로그인</li>
            <li><strong>수집 항목:</strong> 고유 사용자 식별자(UID), 구글 계정 이메일, 표시 닉네임, 프로필 이미지 URL</li>
            <li><strong>자동 생성 정보:</strong> 접속 일시, 생성 및 저장한 로또 번호 조합 데이터, 브라우저 환경 정보</li>
            <li><strong>비회원 이용:</strong> 로그인을 하지 않고도 로또 번호 생성, 필터링, 확률 통계 분석, 세금 계산기 등 모든 기본 기능을 제한 없이 무료로 이용할 수 있습니다.</li>
          </ul>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            2. Google 애드센스(AdSense) 및 쿠키(Cookie) 정책 (필수 고지)
          </h2>
          <div className="space-y-3">
            <p>
              본 서비스는 지속적이고 무료인 서비스 운영을 위해 <strong>Google AdSense</strong>를 통한 온라인 광고를 게재하고 있습니다. 이와 관련하여 Google의 개인정보 및 광고 정책에 따라 다음 사항을 투명하게 안내드립니다.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>쿠키(Cookie)의 사용:</strong> Google을 포함한 제3자 공급업체는 사용자가 본 웹사이트나 다른 웹사이트를 이전에 방문한 기록을 기반으로 맞춤형 광고를 제공하기 위해 쿠키를 사용합니다.
              </li>
              <li>
                <strong>광고 쿠키의 역할:</strong> Google의 광고 쿠키 사용을 통해 Google 및 파트너사는 사용자의 본 사이트 방문 기록 및 인터넷 상의 다른 사이트 방문 기록을 바탕으로 관련성 높은 최적의 광고를 사용자에게 게재할 수 있습니다.
              </li>
              <li>
                <strong>맞춤설정 광고 선택 해제 방법:</strong> 사용자는 언제든지 
                <a 
                  href="https://adssettings.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1 mr-1"
                >
                  Google 광고 설정
                </a>
                을 방문하여 맞춤설정 광고를 사용 중지(Opt-out)할 수 있습니다. 또는 
                <a 
                  href="https://www.aboutads.info/choices/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1 mr-1"
                >
                  www.aboutads.info
                </a>
                를 방문하여 제3자 공급업체의 맞춤설정 광고용 쿠키 사용을 직접 차단할 수 있습니다.
              </li>
              <li>
                <strong>웹 브라우저 설정을 통한 쿠키 거부:</strong> 사용자는 사용하는 웹 브라우저(Chrome, Safari, Edge 등)의 설정을 조정하여 모든 쿠키를 허용하거나, 쿠키가 저장될 때마다 확인을 거치거나, 모든 쿠키의 저장을 거부할 수 있습니다.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">3. 개인정보의 보유 및 이용 기간</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>회원의 개인정보 및 저장된 번호 데이터는 이용자가 회원 탈퇴를 요청하거나 데이터를 직접 삭제할 때까지 안전하게 보관됩니다.</li>
            <li>로그아웃 상태에서도 저장된 데이터는 유지되며, 탈퇴 시 데이터베이스에서 즉시 영구 파기됩니다.</li>
          </ul>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">4. 개인정보의 제3자 제공 금지</h2>
          <p>
            로또그래는 이용자의 동의 없이 개인정보를 외부에 제공하거나 제3자에게 판매·임대하지 않습니다. 법령에 의하여 수사기관의 적법한 절차에 따른 요구가 있는 경우에 한해서만 예외로 합니다.
          </p>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            5. 개인정보 보호책임자 및 문의처
          </h2>
          <p className="mb-2">서비스 이용 중 발생하는 개인정보 보호 관련 민원이나 문의사항은 아래의 공식 관리자 이메일로 연락주시면 신속히 답변드리겠습니다.</p>
          <div className="bg-gray-50 dark:bg-gray-800/60 p-4 rounded-xl text-sm space-y-1">
            <p><strong>서비스명:</strong> 로또그래 (LottoGrae)</p>
            <p><strong>운영자:</strong> 로또그래 운영팀</p>
            <p><strong>공식 문의 이메일:</strong> <a href="mailto:lottograe@gmail.com" className="text-blue-600 dark:text-blue-400 underline">lottograe@gmail.com</a></p>
            <p><strong>시행일자:</strong> 2025년 1월 1일 (최신 개정: 2026년)</p>
          </div>
        </section>
      </div>
    </div>
  );
}
