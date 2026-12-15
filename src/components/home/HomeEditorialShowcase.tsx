import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Homepage city guides — the last block of the approved homepage order
 * (life stages, hero calculator, Money Calculators, News, Blog, city
 * guides). Declutter (Nick, 15 Dec 2026): Featured Empirical Benchmark
 * Reports moved to the header Reports nav + footer Trust link, and the
 * Algorithmic & Data Integrity Charter moved to the footer Trust/legal
 * links (About, Methodology, Sources, Editorial/Data Policy, Corrections).
 */
export const HomeEditorialShowcase: React.FC = () => {
  return (
    <div className="mt-14 pt-10 border-t border-[#DCE3E0]">
      {/* Featured Flagship City Salary & Living Analysis Guides */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#167D75]">
              Editorial Guides & City Benchmarks
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#102A2E] mt-1 tracking-tight">
              Flagship Metropolitan Salary Guides
            </h2>
          </div>
          <a
            href="/guides"
            className="text-xs sm:text-sm font-semibold text-[#167D75] hover:text-[#0D524D] hover:underline flex items-center space-x-1"
          >
            <span>Browse all 32 comprehensive city salary guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="lw-fluid-grid">
          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">New York City · US</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/nyc-100k" className="hover:text-[#167D75]">Is $100,000 a Good Salary in New York City?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              Full tax withholding breakdown across IRS federal, NY state, and NYC resident taxes, combined with five-borough median rent and monthly savings margins.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>29.3% Total Tax Drag</span>
              <a href="/guides/nyc-100k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>

          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">London · United Kingdom</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/london-75k" className="hover:text-[#167D75]">Is £75,000 a Good Salary in London?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              HMRC PAYE brackets, National Insurance contributions, TfL Zone 1-4 commuting passes, council tax bands, and outer-borough flat rental benchmarks.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>£4,505 Net Monthly</span>
              <a href="/guides/london-75k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>

          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Berlin · Germany</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/berlin-80k" className="hover:text-[#167D75]">Is €80,000 a Good Salary in Berlin?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              Steuerklasse 1 progressive rates, Solidaritätszuschlag, statutory public health insurance (GKV), warm vs cold rent differences, and BVG transit costs.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>€4,004 Net Monthly</span>
              <a href="/guides/berlin-80k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>

          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Dubai · United Arab Emirates</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/dubai-300k" className="hover:text-[#167D75]">Is 300,000 AED a Good Salary in Dubai?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              Analyzing zero personal income tax reality alongside 5% Dubai municipality housing fees, DEWA cooling tariffs, and international healthcare premiums.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>25,000 AED / Month</span>
              <a href="/guides/dubai-300k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>

          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Toronto · Canada</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/toronto-100k" className="hover:text-[#167D75]">Is CA$100,000 a Good Salary in Toronto?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              Federal CRA brackets, Ontario provincial surtax, CPP and Employment Insurance annual maximums, and Greater Toronto Area 1-bedroom rental pressure.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>CA$6,184 Net Monthly</span>
              <a href="/guides/toronto-100k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>

          <article className="bg-white rounded-xl border border-[#DCE3E0] p-5 hover:border-[#167D75] transition-all">
            <span className="text-[11px] font-bold text-[#167D75] uppercase tracking-wider">Sydney · Australia</span>
            <h3 className="text-base font-bold text-[#102A2E] mt-1">
              <a href="/guides/sydney-120k" className="hover:text-[#167D75]">Is A$120,000 a Good Salary in Sydney?</a>
            </h3>
            <p className="text-xs text-[#60706D] mt-2 leading-relaxed">
              Australian Taxation Office (ATO) progressive brackets, 2% Medicare levy, mandatory employer Superannuation, and eastern suburbs median rental rates.
            </p>
            <div className="mt-4 pt-3 border-t border-[#F7F8F5] flex items-center justify-between text-xs font-medium text-[#102A2E]">
              <span>A$7,590 Net Monthly</span>
              <a href="/guides/sydney-120k" className="font-bold text-[#167D75] hover:underline">Read Guide →</a>
            </div>
          </article>
        </div>
      </section>

    </div>
  );
};
