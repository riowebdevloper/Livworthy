import React, { useState, useEffect } from 'react';

export interface CookieConsentState {
  analytics: boolean;
  marketing: boolean;
  timestamp: number;
}

const STORAGE_KEY = 'livworthy_cookie_consent';

export function CookieConsentBanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    let timer: any;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setIsOpen(true);
      }
    } catch {
      // Ignore localStorage access issues in restrictive sandboxes
    }

    // Listen for custom event to reopen preferences from footer or policy links
    const handleReopen = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as CookieConsentState;
          setAnalyticsEnabled(parsed.analytics ?? false);
          setMarketingEnabled(parsed.marketing ?? false);
        }
      } catch {}
      setShowPreferences(true);
      setIsOpen(true);
    };

    window.addEventListener('livworthy:open-cookie-preferences', handleReopen);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('livworthy:open-cookie-preferences', handleReopen);
    };
  }, []);

  const updateConsent = (analytics: boolean, marketing: boolean) => {
    const consent: CookieConsentState = {
      analytics,
      marketing,
      timestamp: Date.now(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {}

    // Dispatch Google Consent Mode v2 update if gtag is available
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('consent', 'update', {
        analytics_storage: analytics ? 'granted' : 'denied',
        ad_storage: marketing ? 'granted' : 'denied',
        ad_user_data: marketing ? 'granted' : 'denied',
        ad_personalization: marketing ? 'granted' : 'denied',
      });

      // When analytics consent is explicitly granted, immediately dispatch a granted pageview
      // so GA4 records this session under the newly created client/device ID.
      if (analytics) {
        try {
          (window as any).gtag('event', 'page_view', {
            page_path: window.location.pathname,
            page_title: document.title,
            page_location: window.location.href,
          });
        } catch {}
      }
    }

    // Dispatch custom event for tag runners
    window.dispatchEvent(
      new CustomEvent('livworthy:consent-updated', { detail: consent })
    );

    setIsOpen(false);
    setShowPreferences(false);
  };

  const handleAcceptAll = () => updateConsent(true, true);
  const handleRejectAll = () => updateConsent(false, false);
  const handleSavePreferences = () => updateConsent(analyticsEnabled, marketingEnabled);

  if (!isOpen) return null;

  // Mobile: sit above the 53px Calculators/Search/Share sticky bar
  // (ShareDownloadSideButtons, md:hidden) so the bar never covers the
  // popup or its buttons. Desktop has no bar, so bottom-0 there.
  return (
    <div
      id="cookie-consent-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-[53px] md:bottom-0 inset-x-0 z-50 max-h-[calc(100dvh-53px)] overflow-y-auto md:max-h-none md:overflow-visible p-4 sm:p-6 bg-[#102A2E]/95 backdrop-blur-md border-t border-[#167D75]/20 shadow-2xl text-[#DCE3E0] transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-none bg-[#3E9A91] animate-pulse"></span>
              <h2 className="text-sm font-bold text-white tracking-wide">
                Privacy & Cookie Choices
              </h2>
            </div>
            <p className="text-xs text-[#C7D8D4] leading-tight">
              Essential storage is used for calculations and language preferences. With your consent, we and
              partners such as Google also use analytics and advertising cookies — including cookies that
              can personalise ads — to measure traffic and fund the free tools. See our{' '}
              <a href="/privacy" className="underline underline-offset-2 hover:text-[#7FB8B1]">Privacy Policy</a>{' '}
              and{' '}
              <a href="/cookie-policy" className="underline underline-offset-2 hover:text-[#7FB8B1]">Cookie Policy</a>.
            </p>
          </div>

          {!showPreferences && (
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
              <button
                id="btn-cookie-reject-all"
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#C7D8D4] bg-[#1B3A3F]/80 hover:bg-[#334D4A]/80 border border-[#334D4A] rounded-lg transition-colors focus:ring-2 focus:ring-[#3E9A91] focus:outline-none"
              >
                Reject Non-Essential
              </button>
              <button
                id="btn-cookie-preferences"
                type="button"
                onClick={() => setShowPreferences(true)}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#C7D8D4] hover:text-white bg-transparent border border-[#334D4A] hover:border-[#60706D] rounded-lg transition-colors focus:ring-2 focus:ring-[#3E9A91] focus:outline-none"
              >
                Preferences
              </button>
              <button
                id="btn-cookie-accept-all"
                type="button"
                onClick={handleAcceptAll}
                className="px-5 py-2 text-xs sm:text-sm font-bold text-white bg-[#167D75] hover:bg-[#0D524D] rounded-lg transition-colors shadow-lg shadow-[#167D75]/20 focus:ring-2 focus:ring-[#7FB8B1] focus:outline-none"
              >
                Accept All
              </button>
            </div>
          )}
        </div>

        {showPreferences && (
          <div className="mt-2 pt-4 border-t border-[#1B3A3F] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Essential */}
              <div className="p-3.5 bg-[#102A2E]/80 border border-[#1B3A3F] rounded-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm text-white">Strictly Necessary</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-950/80 border border-[#167D75]/30 text-[#7FB8B1] font-mono">
                      Always Active
                    </span>
                  </div>
                  <p className="text-xs text-[#9FB8B2] leading-normal">
                    Required for statutory tax calculation math, persistent currency selectors, and
                    secure localized routing.
                  </p>
                </div>
              </div>

              {/* Analytics */}
              <div className="p-3.5 bg-[#102A2E]/80 border border-[#1B3A3F] rounded-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm text-white">Measurement & Analytics</span>
                    <input
                      type="checkbox"
                      id="consent-analytics"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                      className="w-4 h-4 rounded text-[#167D75] focus:ring-[#3E9A91] bg-[#1B3A3F] border-[#334D4A] cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-[#9FB8B2] leading-normal">
                    Google Analytics (gtag.js) to measure aggregate page visits, guide readership,
                    and calculation load times.
                  </p>
                </div>
              </div>

              {/* Marketing */}
              <div className="p-3.5 bg-[#102A2E]/80 border border-[#1B3A3F] rounded-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm text-white">Advertising Personalization</span>
                    <input
                      type="checkbox"
                      id="consent-marketing"
                      checked={marketingEnabled}
                      onChange={(e) => setMarketingEnabled(e.target.checked)}
                      className="w-4 h-4 rounded text-[#167D75] focus:ring-[#3E9A91] bg-[#1B3A3F] border-[#334D4A] cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-[#9FB8B2] leading-normal">
                    Google AdSense personalization tags used exclusively for compliant, non-intrusive
                    site monetization.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-4 text-xs text-[#9FB8B2]">
                <a href="/privacy" className="hover:text-[#3E9A91] underline underline-offset-2">
                  Privacy Policy
                </a>
                <a href="/cookie-policy" className="hover:text-[#3E9A91] underline underline-offset-2">
                  Cookie Policy
                </a>
                <a href="/data-policy" className="hover:text-[#3E9A91] underline underline-offset-2">
                  Data Policy
                </a>
                <a href="/editorial-policy" className="hover:text-[#3E9A91] underline underline-offset-2">
                  Editorial Methodology
                </a>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="btn-cookie-cancel-preferences"
                  type="button"
                  onClick={() => setShowPreferences(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#9FB8B2] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  id="btn-cookie-save-choices"
                  type="button"
                  onClick={handleSavePreferences}
                  className="px-5 py-2 text-xs sm:text-sm font-bold text-[#102A2E] bg-[#3E9A91] hover:bg-[#7FB8B1] rounded-lg transition-colors focus:ring-2 focus:ring-[#7FB8B1]"
                >
                  Save Choices
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
