import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { CORE_GLOSSARY, GlossaryTerm } from '../../data/transparency';
import { useI18n } from '../../context/I18nContext';

interface FinancialGlossaryProps {
  termsToShow?: string[];
  title?: string;
  defaultExpanded?: boolean;
}

export const FinancialGlossary: React.FC<FinancialGlossaryProps> = ({
  termsToShow,
  title,
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);
  const { t } = useI18n();

  const displayTitle = title || t('common.methodology');

  const displayedTerms = termsToShow
    ? CORE_GLOSSARY.filter((t) => termsToShow.includes(t.term))
    : CORE_GLOSSARY;

  return (
    <section
      aria-label={displayTitle}
      className="bg-white border border-[#DCE3E0] rounded-2xl p-6 shadow-xs space-y-4"
    >
      <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#DDF2EC] flex items-center justify-center text-[#0D625B]">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#102A2E]">{displayTitle}</h3>
            <p className="text-xs text-[#60706D]">{t('common.disclaimer')}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label={isExpanded ? t('common.close') : t('common.action')}
          className="p-1.5 rounded-lg text-[#60706D] hover:text-[#102A2E] hover:bg-[#EEF2F0] transition-colors"
        >
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="pt-4 border-t border-[#EEF2F0] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {displayedTerms.map((item: GlossaryTerm) => (
            <article
              key={item.term}
              className="p-4 bg-[#F7F8F5] rounded-xl border border-[#DCE3E0] space-y-2"
            >
              <h4 className="font-bold text-sm text-[#102A2E]">{item.term}</h4>
              <p className="font-medium text-[#1B3A3F]">{item.shortDefinition}</p>
              <p className="text-[#60706D] leading-relaxed">{item.detailedExplanation}</p>
              {item.mathematicalExpression && (
                <div className="p-2 bg-white rounded border border-[#DCE3E0] font-mono text-[11px] text-[#0D524D]">
                  {item.mathematicalExpression}
                </div>
              )}
              <div className="text-[10px] text-[#60706D] pt-1 border-t border-[#DCE3E0]/60">
                Governing Standard: <span className="font-semibold text-[#334D4A]">{item.governingStandard}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
