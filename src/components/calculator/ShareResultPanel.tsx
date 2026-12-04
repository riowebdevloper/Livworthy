import React, { useState } from 'react';
import { Check, Download, Share2 } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { EmailCaptureForm } from './EmailCaptureForm';

interface ShareResultPanelProps {
  /** Calculator name shown on the share card (localized nav label). */
  toolLabel: string;
  /** City the result belongs to. */
  cityName: string;
  /** City id stored with email signups from this panel. */
  cityId?: string;
  /** Main figure line for the share card, e.g. a formatted take-home line. */
  headline: string;
  /** Extra formatted lines rendered on the share card under the headline. */
  cardLines: string[];
  /** Plain-text summary used by the Web Share API / clipboard fallback. */
  shareText: string;
  /** Result values carried in the share link as URL query params. */
  shareParams: Record<string, string>;
}

/**
 * Shared "Share your result" + email capture panel rendered under every
 * calculator result (Salary Worth, Salary After Tax, Salary Needed, Cost of
 * Living, City Comparison, Job Offer Value).
 *
 * Sharing offers three routes:
 * 1. A share link that carries the result in URL params (city, salary,
 *    take-home) so the recipient lands on the same calculator context.
 * 2. The Web Share API when available, with a copy-to-clipboard fallback.
 * 3. A generated 1200x630 share card image (canvas) with the city, salary
 *    and take-home figure plus LivWorthy branding, ready to post anywhere.
 */
export const ShareResultPanel: React.FC<ShareResultPanelProps> = ({
  toolLabel,
  cityName,
  cityId,
  headline,
  cardLines,
  shareText,
  shareParams,
}) => {
  const { dict } = useI18n();
  const [linkCopied, setLinkCopied] = useState(false);

  const buildShareUrl = (): string => {
    if (typeof window === 'undefined') return 'https://www.livworthy.com';
    try {
      const url = new URL(window.location.href);
      for (const [key, value] of Object.entries(shareParams)) {
        url.searchParams.set(key, value);
      }
      url.searchParams.set('utm_source', 'share');
      return url.toString();
    } catch {
      return window.location.href;
    }
  };

  const handleShare = async () => {
    const shareUrl = buildShareUrl();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'LivWorthy', text: shareText, url: shareUrl });
        return;
      } catch {
        // User dismissed the share sheet or sharing failed: fall through to copy.
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      // Clipboard unavailable (permissions): leave state unchanged.
    }
  };

  const handleDownloadCard = () => {
    if (typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background + brand band
    ctx.fillStyle = '#102A2E';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = '#167D75';
    ctx.fillRect(0, 0, 1200, 10);

    ctx.fillStyle = '#7ED3C3';
    ctx.font = '700 34px Arial, sans-serif';
    ctx.fillText('LivWorthy', 64, 92);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 26px Arial, sans-serif';
    ctx.fillText(toolLabel, 64, 140);

    ctx.font = '800 64px Arial, sans-serif';
    ctx.fillText(cityName, 64, 236);

    ctx.fillStyle = '#7ED3C3';
    ctx.font = '800 56px Arial, sans-serif';
    ctx.fillText(headline, 64, 330);

    ctx.fillStyle = '#DCE3E0';
    ctx.font = '400 32px Arial, sans-serif';
    cardLines.slice(0, 3).forEach((line, i) => {
      ctx.fillText(line, 64, 404 + i * 52);
    });

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px Arial, sans-serif';
    ctx.fillText('LivWorthy — livworthy.com', 64, 566);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objectUrl;
      a.download = 'livworthy-result.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
    }, 'image/png');
  };

  return (
    <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE3E0] p-4 sm:p-5 shadow-xs no-print">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#102A2E] flex items-center gap-1.5">
          <Share2 className="w-3.5 h-3.5 text-[#167D75] shrink-0" />
          <span>{dict.growth.shareYourResult}</span>
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 min-h-[38px] rounded-lg bg-[#102A2E] text-white hover:bg-[#167D75] transition-colors cursor-pointer"
          >
            {linkCopied ? (
              <Check className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Share2 className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="whitespace-nowrap">
              {linkCopied ? dict.common.copied : dict.growth.shareYourResult}
            </span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCard}
            className="inline-flex items-center justify-center space-x-1.5 text-xs font-semibold px-3 py-2 min-h-[38px] rounded-lg border border-[#DCE3E0] text-[#102A2E] hover:bg-[#F7F8F5] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#167D75] shrink-0" />
            <span className="whitespace-nowrap">{dict.growth.downloadShareCard}</span>
          </button>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-[#F7F8F5]">
        <EmailCaptureForm cityId={cityId} source="calculator" variant="card" />
      </div>
    </div>
  );
};
