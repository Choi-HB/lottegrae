import { useState } from 'react';
import { Share2, Copy, Check } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { SITE_URL } from '../lib/seoData';

interface ShareActionsProps {
  title?: string;
  text: string;
  url?: string;
  compact?: boolean;
}

export default function ShareActions({
  title = '로또그래 - 로또 번호 생성 & 조합 분석기',
  text,
  url = SITE_URL,
  compact = false,
}: ShareActionsProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(url);
  const encodedFull = encodeURIComponent(`${text}\n${url}`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      showToast('클립보드에 복사되었습니다.', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('복사에 실패했습니다.', 'error');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          handleCopy();
        }
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-xs"
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
        <span>SNS 공유</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 text-xs font-medium transition-colors"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? '복사됨' : '복사'}</span>
      </button>

      {!compact && (
        <>
          <a
            href={`https://band.us/plugin/share?body=${encodedFull}&route=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#03C75A]/10 hover:bg-[#03C75A]/20 text-[#02a64b] dark:text-[#2bd677] border border-[#03C75A]/25 text-xs font-bold transition-colors"
          >
            밴드
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-gray-900/5 dark:bg-white/10 hover:bg-gray-900/10 dark:hover:bg-white/20 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 text-xs font-bold transition-colors"
          >
            X
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold transition-colors"
          >
            페이스북
          </a>
        </>
      )}
    </div>
  );
}
