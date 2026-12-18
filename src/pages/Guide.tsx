import { BookOpen, MapPin, Clock, Trophy, AlertCircle, CheckCircle, FileText, Building2, Smartphone, HelpCircle } from 'lucide-react';
import AdBanner from '../components/AdBanner';
import SeoHead from '../components/SeoHead';
import { GUIDE_FAQ } from '../lib/faqData';

export default function Guide() {
  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 overflow-hidden">
      <SeoHead path="/guide" />
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-4 border border-emerald-200 dark:border-emerald-800">
          <BookOpen className="w-4 h-4" />
          <span>로또 6/45 공식 가이드</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3 sm:mb-4">
          로또 6/45 구매 및 당첨금 수령 완벽 가이드
        </h1>
        <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          초보자부터 숙련자까지 한눈에 확인하는 로또 6/45 게임 규칙, 판매시간, 등위별 당첨금 수령처와 필수 주의사항입니다.
        </p>
      </div>

      <div className="space-y-6 sm:space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
        {/* Section 1: Rules & How to play */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-4 sm:p-8 overflow-hidden">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            1. 로또 6/45 기본 규칙 및 참여 방법
          </h2>
          <p className="mb-4">
            로또 6/45는 1부터 45까지의 숫자 중에서 <strong>6개의 번호</strong>를 맞히는 대한민국 대표 숫자 추첨식 복권입니다. 한 게임당 가격은 <strong>1,000원</strong>이며, 1장의 복권 용지(슬립지)에 A열부터 E열까지 최대 5게임(5,000원)을 마킹하여 구매할 수 있습니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">자동 선택</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                판매 단말기 컴퓨터가 무작위로 6개의 번호를 자동으로 부여하는 방식으로, 역대 1등 당첨자의 약 65% 이상이 자동 방식에서 배출됩니다.
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">수동 선택</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                구매자가 1~45 중 6개의 번호를 직접 생각하거나 로또그래와 같은 분석 프로그램을 통해 골라 마킹하는 방식입니다.
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">반자동 선택</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                1~5개의 번호(고정수)만 직접 마킹하고 '자동' 칸을 함께 체크하면, 나머지 부족한 번호를 단말기가 자동으로 채워주는 방식입니다.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Time & Broadcast */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            2. 판매 시간 및 추첨 방송 안내
          </h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/40">
              <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-900 dark:text-white text-sm">로또 판매 시간</strong>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                  • 평일 및 일요일: 매일 오전 6시 00분 ~ 밤 12시(24시) 00분까지 연중무휴 판매<br />
                  • <strong>토요일(추첨일): 오전 6시 00분 ~ 오후 8시 00분 마감 (오후 8시 이후에는 발권 불가)</strong>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 bg-purple-50/50 dark:bg-purple-950/20 rounded-xl border border-purple-100 dark:border-purple-900/40">
              <Trophy className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-900 dark:text-white text-sm">추첨 방송 및 시간</strong>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                  • <strong>매주 토요일 오후 8시 35분경 MBC 지상파 방송</strong>을 통해 전국에 생중계로 추첨이 진행됩니다.<br />
                  • 프랑스 림베르(Ryo-Catteau)사의 비너스(Venus) 추첨기를 사용하여 공정한 무작위 추첨을 진행합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Prize Ranks & Conditions */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            3. 당첨 등위별 당첨 조건 및 당첨금 배분
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/60">
                <tr>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">등위</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">일치 조건</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">당첨금 배분 기준</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-700 dark:text-gray-300">평균 당첨금</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="px-4 py-3 font-bold text-amber-600 dark:text-amber-400">1등</td>
                  <td className="px-4 py-3">당첨번호 6개 모두 일치</td>
                  <td className="px-4 py-3">총 당첨금 중 4·5등 당첨금을 제외한 금액의 75%</td>
                  <td className="px-4 py-3 font-semibold">약 15억 ~ 30억 원</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-blue-600 dark:text-blue-400">2등</td>
                  <td className="px-4 py-3">당첨번호 5개 + 보너스 번호 일치</td>
                  <td className="px-4 py-3">총 당첨금 중 4·5등 당첨금을 제외한 금액의 12.5%</td>
                  <td className="px-4 py-3 font-semibold">약 4,000만 ~ 7,000만 원</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-green-600 dark:text-green-400">3등</td>
                  <td className="px-4 py-3">당첨번호 5개 일치</td>
                  <td className="px-4 py-3">총 당첨금 중 4·5등 당첨금을 제외한 금액의 12.5%</td>
                  <td className="px-4 py-3 font-semibold">약 120만 ~ 160만 원 (비과세)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">4등</td>
                  <td className="px-4 py-3">당첨번호 4개 일치</td>
                  <td className="px-4 py-3">고정 당첨금</td>
                  <td className="px-4 py-3 font-semibold">50,000원 (고정, 비과세)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">5등</td>
                  <td className="px-4 py-3">당첨번호 3개 일치</td>
                  <td className="px-4 py-3">고정 당첨금</td>
                  <td className="px-4 py-3 font-semibold">5,000원 (고정, 비과세)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Claiming Locations */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            4. 등위별 당첨금 수령 장소 및 준비물
          </h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-amber-500 text-white font-bold text-xs">1등</span>
                <strong className="text-gray-900 dark:text-white">NH농협은행 본점 (서울 서대문) 방문 필수</strong>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                • <strong>장소:</strong> 서울특별시 중구 충정로1가 120 (지하철 5호선 서대문역 5번 출구 인근 NH농협은행 본점 복권사업팀)<br />
                • <strong>필수 준비물:</strong> 당첨 복권 원본, 신분증(주민등록증, 운전면허증, 여권 등)<br />
                • <strong>유의사항:</strong> 농협 지역농협(지역축협)이나 일반 지점에서는 1등 당첨금을 수령할 수 없으며 오직 서울 본점에서만 가능합니다.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/40 dark:bg-blue-950/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-blue-500 text-white font-bold text-xs">2등 · 3등</span>
                <strong className="text-gray-900 dark:text-white">전국 NH농협은행 각 지점</strong>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                • 전국 어디서나 간판에 'NH농협은행'이라고 표기된 금융 지점에서 수령 가능 (단, '지역농축협' 제외)<br />
                • <strong>필수 준비물:</strong> 당첨 복권 원본, 신분증
              </p>
            </div>

            <div className="p-4 rounded-xl border border-green-200 dark:border-green-900/50 bg-green-50/40 dark:bg-green-950/20">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-green-500 text-white font-bold text-xs">4등 · 5등</span>
                <strong className="text-gray-900 dark:text-white">전국 로또 복권 판매점 및 NH농협은행 지점</strong>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                • 동네 복권방이나 편의점 등 일반 로또 판매점 어디서나 당첨 복권을 제시하면 즉시 현금으로 수령하거나 새 로또 복권으로 교환 가능<br />
                • <strong>필수 준비물:</strong> 당첨 복권 원본 (신분증 불필요)
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Important warnings */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-red-500" />
            5. 당첨금 수령 시 반드시 기억해야 할 3대 주의사항
          </h2>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 font-bold flex items-center justify-center shrink-0 text-sm">
                1
              </div>
              <div>
                <strong className="block text-gray-900 dark:text-white text-base">지급 기한은 추첨 개시일로부터 1년 이내</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  당첨 복권의 지급 만료 기한은 해당 회차 <strong>지급 개시일로부터 정확히 1년</strong>입니다. 지급 기한 종료일이 공휴일 또는 토·일요일인 경우에는 다음 은행 영업일까지 수령 가능합니다. 
                  기한 내에 찾아가지 않은 미수령 당첨금은 복권 및 복권기금법에 따라 전액 복권기금으로 귀속되어 저소득층 복지 사업에 쓰이게 됩니다.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 font-bold flex items-center justify-center shrink-0 text-sm">
                2
              </div>
              <div>
                <strong className="block text-gray-900 dark:text-white text-base">복권 구매 즉시 뒷면에 성명과 주민등록번호 서명하기</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  로또 복권은 <strong>'무기명 채권'</strong>에 해당합니다. 즉, 원칙적으로 복권 실물을 손에 쥐고 있는 사람이 소유자로 간주됩니다. 
                  분실이나 도난, 위조 분쟁을 방지하기 위해 복권을 구매하자마자 반드시 복권 뒷면의 서명란에 본인의 이름과 연락처(또는 주민등록번호 앞자리)를 자필로 정직하게 기재해 두시는 것이 가장 안전합니다.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 font-bold flex items-center justify-center shrink-0 text-sm">
                3
              </div>
              <div>
                <strong className="block text-gray-900 dark:text-white text-base">복권 훼손 시 원형 보존 및 일련번호 판독 기준</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  당첨 복권이 세탁기에 들어가거나 찢어져 훼손된 경우, 복권 원형의 <strong>1/2 이상이 보존</strong>되어 있고 컴퓨터 바코드 및 하단 <strong>일련번호의 2분의 1 이상이 판독 가능</strong>하여 단말기를 통해 당첨 검증이 가능한 경우에만 정상 지급이 가능합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Online vs Offline Comparison & QR check */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            6. 오프라인 판매점 구매 vs 동행복권 인터넷 구매 비교
          </h2>
          <div className="overflow-x-auto mb-5">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-xs sm:text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/60">
                <tr>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">구분</th>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">오프라인 복권 판매점</th>
                  <th className="px-4 py-2.5 text-left font-bold text-gray-700 dark:text-gray-300">동행복권 공식 인터넷 구매</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                <tr>
                  <td className="px-4 py-2.5 font-semibold">구매 한도</td>
                  <td className="px-4 py-2.5">1인 1회 최대 10만 원</td>
                  <td className="px-4 py-2.5">1회차당 1인 5,000원 (PC·모바일웹)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">결제 수단</td>
                  <td className="px-4 py-2.5">현금만 가능 (신용카드 불가)</td>
                  <td className="px-4 py-2.5">가상계좌 예치금 충전 (케이뱅크 등)</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">4·5등 수령</td>
                  <td className="px-4 py-2.5">판매점 직접 방문해 현금/교환</td>
                  <td className="px-4 py-2.5">추첨 후 예치금 계좌로 자동 입금</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-semibold">분실 위험</td>
                  <td className="px-4 py-2.5">실물 종이 분실 시 수령 불가</td>
                  <td className="px-4 py-2.5">계정 내 전자 보관으로 분실 위험 없음</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 text-xs sm:text-sm">
            <strong className="block text-gray-900 dark:text-white mb-1">QR코드 당첨 확인 시 주의사항</strong>
            <p className="text-gray-600 dark:text-gray-400">
              종이 복권 상단 우측의 QR코드를 스마트폰 카메라로 스캔하면 동행복권 공식 당첨 확인 페이지로 연결됩니다. 단, 공식 도메인(<code>dhlottery.co.kr</code>)이 맞는지 확인하고, QR 확인 후에도 4·5등 교환 전 실물 복권을 훼손하지 않도록 주의하세요.
            </p>
          </div>
        </section>

        {/* Section 7: FAQ */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            7. 로또 6/45 구매·수령 자주 묻는 질문 (FAQ)
          </h2>
          <div className="space-y-3">
            {GUIDE_FAQ.map((item, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 mb-1.5">Q. {item.question}</h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">A. {item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AdBanner in content-rich page */}
        <AdBanner />
      </div>
    </div>
  );
}
