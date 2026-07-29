export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">이용약관</h1>
      <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">제1조 (목적)</h2>
          <p>본 약관은 로또그래(이하 "서비스")가 제공하는 서비스의 이용조건 및 절차, 이용자와 서비스의 권리, 의무, 책임사항을 규정함을 목적으로 합니다.</p>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">제2조 (서비스의 제공 및 책임의 한계)</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>서비스는 회원에게 로또 번호 생성, 조건별 필터링, 번호 저장 관리 등의 편의 기능을 무료로 제공합니다.</li>
            <li>서비스에서 생성 및 추천하는 번호 조합은 랜덤 확률과 통계에 기반한 것으로 <strong>로또 당첨을 절대적으로 보장하지 않습니다.</strong></li>
            <li>사용자가 서비스의 번호를 활용하여 복권을 구매한 결과(낙첨 등)에 대해 <strong>서비스는 일체의 법적 책임을 지지 않습니다.</strong></li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">제3조 (회원의 가입 및 이용)</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>서비스는 구글 소셜 로그인을 통해 간편한 가입 절차를 제공합니다.</li>
            <li>회원은 자신이 저장한 번호 데이터를 조회하고 관리할 수 있습니다.</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">제4조 (개인정보보호)</h2>
          <p>서비스는 관련 법령이 정하는 바에 따라 회원의 개인정보를 보호하기 위해 노력합니다. 자세한 사항은 개인정보처리방침에 따릅니다.</p>
        </section>
      </div>
    </div>
  );
}
