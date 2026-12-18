import { Dices, Sparkles, Shield, HeartHandshake, Mail, Code2, Users, CheckCircle } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';

export default function About() {
  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/about" />
      {/* Hero header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 text-xs font-semibold mb-4 border border-green-200 dark:border-green-800">
          <Sparkles className="w-4 h-4" />
          <span>로또그래 공식 소개</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          더 스마트하고 건전한 복권 문화를 만듭니다
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          '로또그래'는 단순한 난수 생성을 넘어, 수학적 확률과 통계적 필터링을 통해 이용자들에게 신뢰할 수 있는 로또 번호 조합 및 종합 분석 정보를 제공하는 비영리성 무료 웹 플랫폼입니다.
        </p>
      </div>

      <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
        {/* Core Mission */}
        <section className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-green-600 dark:text-green-400" />
            우리의 설립 목적과 철학
          </h2>
          <p className="mb-4">
            매주 수많은 분들이 한 주의 희망과 소소한 설렘을 안고 로또 6/45 복권을 구매합니다. 하지만 시중에는 "100% 당첨 보장"이나 "유료 VIP 번호 추천"을 미끼로 서민들을 현혹하는 불법 유료 로또 번호 사이트가 난립하고 있습니다.
          </p>
          <p className="mb-4">
            <strong>로또그래</strong>는 이러한 비양심적인 상업주의에 반대하며 출범하였습니다. 로또의 모든 번호 추첨은 <strong>완전한 독립시행</strong>이자 수학적 확률 게임입니다. 우리는 과장된 허위 광고를 철저히 배제하고, 투명한 수학적 알고리즘과 통계 분석 도구를 누구나 <strong>100% 무료</strong>로 이용할 수 있도록 공개하고 있습니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
              <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">완전 무료 정책</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">어떠한 결제나 유료 회원 가입도 일체 요구하지 않습니다.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
              <Shield className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">투명한 알고리즘</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">수학적 확률과 검증된 균형 필터만을 적용합니다.</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
              <Users className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">건전한 여가 지향</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">소액 구매 권장 및 복권 과몰입 방지를 선도합니다.</p>
            </div>
          </div>
        </section>

        {/* Features explained */}
        <section className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            로또그래가 제공하는 주요 서비스
          </h2>
          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4 py-1">
              <h3 className="font-bold text-gray-900 dark:text-white text-base">스마트 번호 자동 생성 엔진</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                사용자가 선호하는 번호(고정수)와 제외하고 싶은 번호(제외수)를 자유롭게 지정할 수 있으며, 홀짝 균형(2:4 ~ 4:2), 합계 구간(100 ~ 170), 연속 번호 필터 등 전체 조합 분포의 중심 구간에 해당하는 균형 잡힌 조합을 구성할 수 있도록 돕습니다.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4 py-1">
              <h3 className="font-bold text-gray-900 dark:text-white text-base">로또 당첨금 계산기 (실수령액)</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                2023년 개정된 최신 소득세법(비과세 한도 200만 원, 3억 이하 22%, 3억 초과 33%)을 반영하여 당첨금 입력 시 소득세와 주민세 공제 후 실제 통장에 입금되는 금액을 1원 단위까지 정확히 산출해 드립니다.
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4 py-1">
              <h3 className="font-bold text-gray-900 dark:text-white text-base">수학적 확률 및 통계 심층 리포트</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                1/8,145,060이라는 수학적 확률의 의미, 독립시행과 도박사의 오류 팩트 체크, 번호대별 색상 분포 및 전체 8,145,060개 조합의 통계 데이터를 시각화 차트와 함께 알기 쉽게 해설합니다.
              </p>
            </div>
            <div className="border-l-4 border-amber-500 pl-4 py-1">
              <h3 className="font-bold text-gray-900 dark:text-white text-base">클라우드 번호 보관함</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                구글 원클릭 로그인을 통해 생성한 마음에 드는 번호를 안전하게 클라우드에 보관하고, 언제 어디서든 PC와 모바일에서 편리하게 확인하고 관리할 수 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* Publisher & Contact Transparency */}
        <section className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Mail className="w-5 h-5 text-green-600 dark:text-green-400" />
            운영진 정보 및 공식 문의처
          </h2>
          <p className="mb-4 text-sm sm:text-base">
            로또그래는 사용자의 피드백을 적극적으로 수용하여 매주 서비스 안정화와 기능 개선을 진행하고 있습니다. 기능 제안, 버그 신고, 제휴 문의 등은 언제든 아래 연락처로 편하게 보내주세요.
          </p>
          <div className="bg-gray-50 dark:bg-gray-800/60 p-5 rounded-xl border border-gray-100 dark:border-gray-800 space-y-2 text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-gray-200/60 dark:border-gray-700/60">
              <span className="text-gray-500 dark:text-gray-400 font-medium">플랫폼 명칭</span>
              <span className="font-bold text-gray-900 dark:text-white">로또그래 (LottoGrae)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-gray-200/60 dark:border-gray-700/60">
              <span className="text-gray-500 dark:text-gray-400 font-medium">운영 주체</span>
              <span className="font-medium text-gray-900 dark:text-white">로또그래 콘텐츠 & 개발팀</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-gray-200/60 dark:border-gray-700/60">
              <span className="text-gray-500 dark:text-gray-400 font-medium">공식 대표 이메일</span>
              <a href="mailto:lottograe@gmail.com" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                lottograe@gmail.com
              </a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1">
              <span className="text-gray-500 dark:text-gray-400 font-medium">서비스 이용료</span>
              <span className="font-bold text-green-600 dark:text-green-400">평생 전면 무료 (No-Fee)</span>
            </div>
          </div>
        </section>

        {/* AdBanner in content-rich page */}
        <AdBanner />
      </div>
    </div>
  );
}
