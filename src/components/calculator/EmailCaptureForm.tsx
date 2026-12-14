import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { subscribeNewsletter } from '../../api/client';
import { useI18n } from '../../context/I18nContext';

interface EmailCaptureFormProps {
  /** City the signup is attributed to (stored with the signup for export). */
  cityId?: string;
  /** Where the form is shown: under a calculator result or in the footer. */
  source: 'calculator' | 'footer';
  /** Compact layout for the footer (no card chrome, inherits footer styling). */
  variant?: 'card' | 'inline' | 'band';
}

/**
 * Shared email capture for the monthly salary & cost-of-living updates list.
 * Copy: "Get updated salary & cost-of-living data for your city every month"
 * (dict.growth.monthlyUpdates). Signups are stored server-side via
 * POST /api/newsletter/subscribe (newsletter_signups table, admin CSV export).
 */
export const EmailCaptureForm: React.FC<EmailCaptureFormProps> = ({
  cityId,
  source,
  variant = 'card',
}) => {
  const { dict, locale } = useI18n();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMessage(dict.growth.invalidEmail);
      setStatus('error');
      return;
    }
    setStatus('submitting');
    setErrorMessage('');
    try {
      await subscribeNewsletter({ email: trimmed, cityId, source, locale });
      setStatus('done');
    } catch {
      setErrorMessage(dict.growth.subscribeFailed);
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="flex items-center space-x-2 text-xs font-semibold text-[#0D625B] bg-[#DDF2EC] px-4 py-2.5 rounded-none border border-[#167D75]/20">
        <Check className="w-4 h-4 text-[#167D75] shrink-0" />
        <span>{dict.growth.subscribed}</span>
      </div>
    );
  }

  const form = (
    <>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          aria-label={dict.growth.emailUpdatesAriaLabel}
          className="bg-white border border-[#DCE3E0] rounded-none px-3.5 py-2 text-xs text-[#102A2E] placeholder-[#94A3B8] focus:outline-none focus:border-[#167D75] w-full sm:w-64"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="bg-[#102A2E] hover:bg-[#167D75] disabled:opacity-60 text-white text-xs font-semibold px-4 py-2 rounded-none transition-colors shrink-0 cursor-pointer"
        >
          {dict.growth.subscribe}
        </button>
      </form>
      {status === 'error' && (
        <p className="text-xs font-medium text-red-600 mt-2">{errorMessage}</p>
      )}
    </>
  );

  if (variant === 'band') {
    return <div className="w-full">{form}</div>;
  }

  if (variant === 'inline') {
    return (
      <div className="w-full md:w-auto">
        <p className="text-xs text-[#60706D] max-w-xl mb-3 flex items-start gap-1.5">
          <Mail className="w-3.5 h-3.5 text-[#167D75] shrink-0 mt-0.5" />
          <span>{dict.growth.monthlyUpdates}</span>
        </p>
        {form}
      </div>
    );
  }

  return (
    <div className="w-full">
      <p className="text-xs font-semibold text-[#102A2E] flex items-start gap-1.5">
        <Mail className="w-3.5 h-3.5 text-[#167D75] shrink-0 mt-0.5" />
        <span>{dict.growth.monthlyUpdates}</span>
      </p>
      <div className="mt-3">{form}</div>
    </div>
  );
};
