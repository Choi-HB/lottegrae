export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">개인정보처리방침</h1>
      <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>로또그래(이하 "서비스")는 사용자의 개인정보를 중요하게 생각하며, 안전하게 관리하고 있습니다. 본 방침은 서비스 내에서 개인정보가 어떻게 수집, 이용, 보호되는지 안내합니다.</p>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">1. 수집하는 개인정보 항목</h2>
          <p>서비스는 회원 구별과 원활한 저장 기능 제공을 위해 최소한의 정보만 수집합니다.</p>
          <ul className="list-disc ml-5 space-y-1">
            <li><strong>수집 방법:</strong> Google 소셜 로그인</li>
            <li><strong>필수 수집 항목:</strong> 이메일 주소, 이름(또는 닉네임), 프로필 사진</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">2. 개인정보의 수집 및 이용 목적</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li><strong>본인 식별:</strong> 소셜 로그인 기반의 계정 구별</li>
            <li><strong>서비스 제공:</strong> 생성된 번호 조합의 클라우드 저장 및 '내 번호' 관리 기능</li>
            <li><strong>부정이용 방지:</strong> 비정상적인 접근 차단 등</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">3. 개인정보의 보유 및 파기</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>사용자의 개인정보는 서비스 이용 기간 동안 보유하며, 회원 탈퇴 시 지체 없이 파기됩니다.</li>
            <li>단, 관계 법령에 의해 보존할 필요가 있는 경우 해당 법령이 정한 기간 동안 보관합니다.</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">4. 개인정보의 제3자 제공 및 위탁</h2>
          <p>서비스는 사용자의 개인정보를 원칙적으로 외부(제3자)에 제공하거나 판매하지 않습니다.</p>
        </section>
      </div>
    </div>
  );
}
