import { ExternalLink, Camera, ShoppingBag, Target, Palette, Cat } from 'lucide-react';

export default function RecommendedSites() {
  const sites = [
    {
      name: '고양이 음성 분석실',
      desc: 'AI 고양이 울음소리 음성 분석 및 집사 맞춤 의사소통 가이드',
      url: 'https://yaongtrans.pages.dev/',
      icon: <Cat className="w-6 h-6" />,
      color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    },
    {
      name: 'AI진단 내 얼굴에 가장 어울리는 인생 컬러찾기',
      desc: 'AI 퍼스널 컬러 진단으로 나만의 인생 컬러와 어울리는 톤 찾기',
      url: 'https://personalcolor-ao0.pages.dev/',
      icon: <Palette className="w-6 h-6" />,
      color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 border-rose-200 dark:border-rose-800',
    },
    {
      name: '당구 매니아',
      desc: '당구연습, AI와 맞대결',
      url: 'https://billiards-efv.pages.dev/',
      icon: <Target className="w-6 h-6" />,
      color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800',
    },
    {
      name: '해외배경 사진찍기',
      desc: '해외명소 50곳 구경하고 나란히 사진찍기',
      url: 'https://product-bakone.pages.dev/',
      icon: <Camera className="w-6 h-6" />,
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    },
    {
      name: '서울전통시장 구경하기',
      desc: '서울전통시장 맛거리, 볼거리 구경하기, 놀이와 추억도 함께',
      url: 'https://seoulmarket-es1.pages.dev/',
      icon: <ShoppingBag className="w-6 h-6" />,
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800',
    }
  ];

  return (
    <section className="w-full max-w-full overflow-hidden mt-8 mb-8 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <span>추천 패밀리 사이트</span>
          <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300">
            파트너 서비스
          </span>
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sites.map((site, idx) => (
          <a
            key={idx}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all group bg-gray-50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 hover:border-green-300 dark:hover:border-green-700"
          >
            <div className={`p-3 rounded-xl border ${site.color} mr-3.5 shrink-0 transition-transform group-hover:scale-110`}>
              {site.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center text-sm group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors leading-snug">
                <span className="line-clamp-2">{site.name}</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 shrink-0 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">{site.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
