import { useEffect } from 'react';

export default function AdBanner() {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error('Adsense error', err);
    }
  }, []);

  return (
    <div className="w-full flex justify-center py-4 mt-8 border-t border-gray-100 dark:border-gray-800">
      <div className="w-full max-w-[728px] h-[90px] bg-gray-50 dark:bg-gray-800/50 rounded-lg flex items-center justify-center text-sm text-gray-400 dark:text-gray-500 overflow-hidden">
        {/* Adsense component */}
        <ins className="adsbygoogle"
             style={{ display: 'inline-block', width: '728px', height: '90px' }}
             data-ad-client="ca-pub-0000000000000000"
             data-ad-slot="1234567890"></ins>
      </div>
    </div>
  );
}
