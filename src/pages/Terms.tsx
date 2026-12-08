import { FileText, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function Terms() {
  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/terms" />
      <div className="flex items-center gap-3 mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
        <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">서비스 이용약관</h1>
      </div>

      <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-8 text-sm sm:text-base leading-relaxed">
        <p className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300">
          본 이용약관은 로또그래(이하 "서비스")가 제공하는 모든 기능 및 정보 제공 서비스의 이용조건 및 절차, 이용자와 서비스 제공자 간의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.
        </p>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            제1조 (목적 및 서비스의 정의)
          </h2>
          <p>
            '로또그래'는 로또 6/45 복권에 관심 있는 사용자들에게 무작위 번호 추출, 고정수/제외수 필터링, 통계적 분석 정보, 당첨금 세금 계산기, 로또 구매 및 수령 가이드 등의 유용한 정보와 편의 기능을 완전 무료로 제공하는 웹 플랫폼입니다.
          </p>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            제2조 (면책 조항 및 책임의 한계 - 필독)
          </h2>
          <div className="space-y-3">
            <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/50 text-amber-900 dark:text-amber-200 text-sm">
              <strong>중요 공지:</strong> 본 서비스에서 생성되는 모든 번호 조합은 수학적 난수 알고리즘과 통계적 필터에 기반한 시뮬레이션 결과물일 뿐, 실제 복권 당첨을 어떠한 경우에도 보장하지 않습니다.
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>당첨 비보장:</strong> 본 사이트가 제공하는 번호 생성 결과, 통계 분석 리포트, 확률 계산치는 참고용 자료이며, 실제 당첨 확률의 절대적인 증가를 법적으로 담보하거나 보장하지 않습니다.
              </li>
              <li>
                <strong>구매 결정의 귀속:</strong> 본 서비스의 정보를 활용하여 실제 복권을 구매할지 여부는 전적으로 이용자 본인의 자유로운 의사와 책임 하에 결정됩니다. 복권 구매 결과(낙첨, 손실 등)에 대해 '로또그래' 및 개발·운영자는 어떠한 민·형사상 법적 책임도 부담하지 않습니다.
              </li>
              <li>
                <strong>독립적 운영:</strong> 본 서비스는 기획재정부 복권위원회 및 동행복권(주)과 법적 제휴나 연관이 없는 순수 독립 정보 제공 웹사이트입니다.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
            제3조 (건전한 복권 문화 준수)
          </h2>
          <p>
            본 서비스는 건전하고 건강한 복권 문화를 적극 장려합니다. 이용자는 1회 구매 한도(10만 원)를 준수해야 하며, 만 19세 미만 청소년의 복권 구매는 법률에 의해 엄격히 금지되어 있습니다. 무리한 과몰입을 지양하고 소소한 여가와 즐거움으로 서비스를 활용하시길 권고합니다.
          </p>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">제4조 (회원의 권리 및 의무)</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>이용자는 본 약관 및 관련 법령을 준수해야 하며, 서비스의 정상적인 운영을 방해하는 해킹, 비정상적 트래픽 유발 등의 행위를 하여서는 안 됩니다.</li>
            <li>소셜 로그인을 통해 등록된 번호 데이터는 이용자 본인의 관리 하에 있으며, 언제든지 삭제 및 관리할 수 있습니다.</li>
          </ul>
        </section>

        <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">제5조 (문의 및 분쟁 해결)</h2>
          <p className="mb-2">서비스 이용과 관련한 문의사항이나 건의사항은 아래의 운영팀 이메일로 접수하실 수 있습니다.</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            운영자 공식 이메일: <a href="mailto:lottograe@gmail.com" className="text-blue-600 dark:text-blue-400 underline font-medium">lottograe@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
