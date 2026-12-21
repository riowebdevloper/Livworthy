import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Homepage city guides (v3 body, Nick 21 Dec 2026): two clean columns,
 * city name one side, verified monthly figure the other. No cards.
 * Figures are the verified flagship set; full guides carry sources.
 */
const CITIES = [
  { name: 'New York', figure: '$5,894/mo', href: '/guides/nyc-100k' },
  { name: 'London', figure: '£4,505/mo', href: '/guides/london-75k' },
  { name: 'Dubai', figure: 'AED 25,000/mo', href: '/guides/dubai-300k' },
  { name: 'Toronto', figure: 'CA$6,184/mo', href: '/guides/toronto-100k' },
  { name: 'Sydney', figure: 'A$7,590/mo', href: '/guides/sydney-120k' },
  { name: 'Berlin', figure: '€4,004/mo', href: '/guides/berlin-80k' },
  { name: 'Mumbai', figure: 'Guide →', href: '/guides/mumbai-25lakh' },
  { name: 'Bengaluru', figure: 'Guide →', href: '/guides/bengaluru-25lakh' },
];

export const HomeEditorialShowcase: React.FC = () => (
  <section aria-label="City salary guides" className="mt-14 sm:mt-16">
    <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#167D75]">
      City guides
    </p>
    <h2 className="text-[27px] sm:text-[32px] font-extrabold text-[#102A2E] tracking-tight leading-tight mt-3">
      What you keep, city by city
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-3.5 sm:gap-y-5 mt-8">
      {CITIES.map((city) => (
        <a
          key={city.href}
          href={city.href}
          className="flex items-baseline justify-between gap-6 group"
        >
          <span className="text-[17px] font-semibold text-[#102A2E] group-hover:text-[#167D75]">
            {city.name}
          </span>
          <span className="text-[15px] font-bold text-[#167D75] whitespace-nowrap">
            {city.figure}
          </span>
        </a>
      ))}
    </div>
    <a
      href="/guides"
      className="inline-flex items-center gap-1 mt-6 text-[15px] font-bold text-[#167D75] hover:text-[#0D524D] hover:underline"
    >
      All city salary guides <ArrowRight className="w-3.5 h-3.5" />
    </a>
  </section>
);
