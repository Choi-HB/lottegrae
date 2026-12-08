import { useEffect, useRef, useState } from 'react';

interface AdBannerProps {
  slot?: string;
  className?: string;
}

/**
 * Google AdSense 배너 슬롯 컴포넌트.
 * - `slot` ID가 지정되지 않은 경우(자동 광고 전용 모드)에는 빈 광고 영역을 표시하지 않고 null을 반환하여
 *   불필요한 공백 없이 Google 애드센스 자동 광고(Auto Ads)가 최적의 위치에 삽입되도록 합니다.
 * - 추후 수동 디스플레이 광고 단위(slot ID)를 발급받아 전달하면 자동으로 해당 슬롯이 활성화됩니다.
 */
export default function AdBanner({ slot, className = '' }: AdBannerProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const [isUnfilled, setIsUnfilled] = useState(false);

  useEffect(() => {
    if (!slot) return;

    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      setIsUnfilled(true);
    }

    const el = insRef.current;
    if (!el) return;

    const observer = new MutationObserver(() => {
      const status = el.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setIsUnfilled(true);
      } else if (status === 'filled') {
        setIsUnfilled(false);
      }
    });

    observer.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] });
    return () => observer.disconnect();
  }, [slot]);

  if (!slot || isUnfilled) {
    return null;
  }

  return (
    <div className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center my-6 ${className}`}>
      <div className="w-full max-w-4xl flex flex-col items-center justify-center overflow-hidden">
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client="ca-pub-8987431890843095"
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
