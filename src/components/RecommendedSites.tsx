import { ExternalLink, Camera, ShoppingBag, Target } from 'lucide-react';

export default function RecommendedSites() {
  const sites = [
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
    <section className="mt-8 mb-8 bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">추천 패밀리 사이트</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sites.map((site, idx) => (
          <a
            key={idx}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all group bg-gray-50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800"
          >
            <div className={`p-3 rounded-xl border ${site.color} mr-4 transition-transform group-hover:scale-110`}>
              {site.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 flex items-center text-sm sm:text-base">
                {site.name}
                <ExternalLink className="w-3 h-3 ml-1 text-gray-400 group-hover:text-blue-500" />
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{site.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
