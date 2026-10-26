import { useEffect } from 'react';

interface AdBannerProps {
  className?: string;
}

export default function AdBanner({ className = '' }: AdBannerProps) {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      // In development or when ads are blocked, silent fail
    }
  }, []);

  return (
    <div className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center my-6 ${className}`}>
      <div className="w-full max-w-4xl min-h-[90px] bg-gray-50 dark:bg-gray-800/40 rounded-xl flex flex-col items-center justify-center overflow-hidden border border-gray-100 dark:border-gray-800/80 p-2">
        <span className="text-[11px] text-gray-400 dark:text-gray-500 mb-1 font-medium tracking-wider uppercase">
          광고
        </span>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: '90px' }}
          data-ad-client="ca-pub-8987431890843095"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}

