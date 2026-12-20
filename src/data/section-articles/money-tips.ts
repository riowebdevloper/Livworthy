import type { SectionArticle } from '../sections';

/**
 * Money Tips & Hacks pillar (Nick, 15 Dec 2026): regular cross-cutting
 * pillar, salary/money angle only. Every guide shows the actual amount
 * saved or earned in a worked example, the step-by-step method, who it
 * works for, and its limits. No generic life hacks, no fake loopholes,
 * no guaranteed-saving claims.
 */
export const MONEY_TIPS_ARTICLES: SectionArticle[] = [
  {
    slug: 'subscription-audit-cancel-unused-2027',
    title: 'The 2027 Subscription Audit: Find the $252 a Year You Never Use',
    description:
      'A one-hour subscription audit for 2027: list every recurring charge, annualise it, cancel what you do not use. Worked example saves $479.76 a year; surveys put average waste at $21 a month.',
    excerpt:
      'The average adult wastes $21 a month on subscriptions they never use. One hour with your statements finds yours — here is the exact method and the math.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'Average wasted on unused subscriptions', value: '$21 a month', note: 'CNET/YouGov survey, 2,522 US adults, 2026' },
      { label: 'That is per year', value: '$252 a year', note: '$21 × 12, before any downgrades' },
      { label: 'Worked example below', value: '$479.76 a year saved', note: 'Cancelling a $29.99 gym + $9.99 app' },
      { label: 'Time needed', value: 'About 1 hour', note: 'Then 10 minutes each quarter' },
    ],
    sections: [
      {
        heading: 'The short answer: your statements know what you forgot',
        paragraphs: [
          'Be honest — can you list every subscription you pay for, right now, from memory? Almost nobody can. They bill quietly, in small amounts, on different days, from different cards and app stores. That is exactly how they are designed: easy to start, easy to forget. A [CNET and YouGov survey of 2,522 US adults in 2026](https://www.moneyunder40.com/subscription-audit-find-hidden-spending/) found the average adult spends $111 a month on subscriptions and wastes $21 a month — $252 a year — on services they never use. An older [C+R Research survey](https://www.moneyunder40.com/subscription-audit-find-hidden-spending/) found the gap is worse than people think: respondents guessed $86 a month, then added it up line by line and reached $219 a month, with 42% still paying for at least one service they had stopped using.',
          'Put that against a real paycheck. On a $100,000 New York salary, take-home pay is $5,894 a month in our verified computation, and about $1,573 a month is left after rent and essentials. A $252-a-year leak is roughly a sixth of one month of that entire savings capacity — recovered not by earning more, but by stopping payments for things you do not use. That is why this is the first money tip we publish: it is the rare saving that asks for one hour, not a lifestyle change. Run your own take-home number first with the [salary after tax calculator](/salary-after-tax), then do the audit below.',
        ],
      },
      {
        heading: 'Step by step: the one-hour audit',
        paragraphs: [
          'Step 1: pull 12 months of statements, not one. Monthly subscriptions show up every month, but annual ones — the $139 renewal, the $99 app plan — appear once a year and hide for the other eleven months. Download a full year from your bank and every card you use.',
          'Step 2: list every recurring charge. Search each statement for the same company name appearing more than once, including the small ones — $2.99, $4.99, $9.99 — that are easy to scroll past. Then check the places statements miss: Apple Subscriptions and Google Play subscriptions on your phone, and PayPal automatic payments if you use it. Write down four facts per line: what it is, what it costs, how often it bills, and when you last actually used it.',
          'Step 3: annualise everything before you judge anything. Monthly prices are designed to sound small. Multiply monthly charges by 12, quarterly by 4, weekly by 52. A $9.99 app is $119.88 a year; a $29.99 gym you never visit is $359.88 a year. The yearly total of the whole list is the number this audit exists to produce.',
          'Step 4: grade each line honestly — used weekly, used monthly, or not used in the last 60 days. Anything in the third group is a cancel candidate no matter how cheap it is, because cheap and unused is still a pure loss. For the middle group, ask whether a cheaper tier, a pause, or a household plan would do the same job.',
          'Step 5: cancel at the billing source, today. If it bills through Apple or Google, cancelling on the service website alone may not stop the charge — cancel where the money actually leaves. Screenshot or save each cancellation confirmation with the date it takes effect.',
          'Step 6: set a quarterly reminder. Prices rise at renewal without asking, and free trials convert silently — the same CNET survey found about half of adults had signed up for a free trial and forgotten to cancel. Ten minutes each quarter keeps the leak closed.',
        ],
        bullets: [
          '12 months of bank and card statements — annual charges hide in single-month views.',
          'Phone app-store subscriptions and PayPal automatic payments checked separately.',
          'Every charge annualised (monthly × 12) before any keep-or-cancel decision.',
          'Not used in 60 days = cancel candidate, however small the price.',
          'Cancel at the billing source and keep the confirmation.',
        ],
      },
      {
        heading: 'Worked example: $479.76 a year back',
        paragraphs: [
          'Take a realistic small stack. A gym membership at $29.99 a month that has not been used in three months, plus a $9.99-a-month app that is never opened. Together that is $39.98 a month. Annualised: $39.98 × 12 = $479.76 a year. Cancelling both returns the full $479.76 — no downgrade, no sacrifice, because neither was being used.',
          'Now add one downgrade. A streaming plan at $15.49 a month dropped to a $9.99 standard tier saves $5.50 a month, which is $66 a year, and you keep the service. Combined with the two cancellations, the audit is worth $545.76 in the first year for about an hour of work. Put that $545.76 through the [savings goal calculator](/tools/savings-goal-calculator) or against a card balance with the [credit card payoff calculator](/tools/credit-card-payoff-calculator) and it stops being an abstract tip — it is a month of groceries for a single person on the USDA low-cost food plan, or a real dent in an emergency fund. Our [budgeting section](/budgeting) shows where it fits in the month, and the [sinking funds guide](/saving/sinking-funds-and-high-yield-savings-2027) shows how to give annual renewals their own line so they stop ambushing you.',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works for anyone with a bank account and at least a few recurring charges — which is nearly every salaried household. It works best if you have changed jobs, moved city, or signed up for trials in the last two years, because that is when forgotten charges accumulate. If you share accounts with a partner or family, do the audit together; half of all "unused" subscriptions turn out to be used by someone else in the house, and cancelling those saves nothing but goodwill.',
          'The limits are real and worth stating. The $21-a-month figure is a survey average, not a promise — your audit may find $5 or $80, and nobody can guarantee your number in advance. Some cancellations only take effect at the end of a paid period, and annual plans you already paid for generally do not refund the unused months, so the saving starts at the next renewal. A few services make cancelling deliberately awkward; if a charge continues after a confirmed cancellation, dispute it with your bank and keep the confirmation as evidence. And this tip cuts waste, not essentials — if your audit finds nothing unused, your money problem is elsewhere, most likely rent, which our [rent section](/rent) prices honestly.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'How often should I do a subscription audit? Once properly, then a 10-minute check each quarter. Prices and habits both change, and renewals are when increases land.',
          'Will cancelling hurt my credit score? Cancelling a subscription is not closing a credit account, so it does not affect your credit score. Just make sure the final payment clears so nothing goes to collections.',
          'What about subscriptions I use but could get cheaper? Downgrade the tier, switch to annual billing only if you are certain you will use it all year, or check whether a household plan covers two people for less than two individual plans. Annual billing on something you might cancel is a trap, not a saving.',
          'Is it worth paying for a subscription-tracking app? Usually not — paying a subscription to find subscriptions is the leak wearing a costume. Your statements plus this method do the same job free.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'List 12 months of recurring charges, annualise every one, cancel anything unused in 60 days at the billing source. Average waste is $252 a year; the worked example above recovers $479.76.',
    },
    related: [
      { label: 'Budget Calculator', href: '/tools/budget-calculator', kind: 'calculator' },
      { label: 'Why Your Salary Runs Out Before Month-End', href: '/budgeting/why-your-salary-runs-out-before-month-end-2027', kind: 'guide' },
      { label: 'Emergency Fund: How Much Do You Need?', href: '/saving/emergency-fund-how-much-do-you-need-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'cut-grocery-bill-without-eating-worse-2027',
    title: 'Cut Your Grocery Bill in 2027 Without Eating Worse: The USDA Math',
    description:
      'USDA food plans price a healthy month of groceries from $305 to $584 for one adult. Moving one plan level down saves about $74-$101 a month — here is the method, with worked examples.',
    excerpt:
      'One adult, one month of healthy groceries: $305 to $584 depending on the plan level. The gap between levels is your saving — if you shop with a system.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'One adult, USDA thrifty plan', value: '$305-$383 a month', note: 'USDA Food Plans, October 2026' },
      { label: 'One adult, USDA moderate plan', value: '$404-$479 a month', note: 'USDA Food Plans, October 2026' },
      { label: 'Moving one level down', value: 'About $74-$101 a month', note: 'Moderate to low-cost, one adult' },
      { label: 'Store brands', value: '20-30% off a food bill', note: 'CDC estimate for generic/store-brand switching' },
    ],
    sections: [
      {
        heading: 'The short answer: pick your plan level on purpose',
        paragraphs: [
          'Every month the [USDA prices four food plans](https://spendcheck.money/blog/how-much-to-spend-on-groceries/) — thrifty, low-cost, moderate-cost and liberal — for a healthy diet cooked at home. In the October 2026 figures, one adult aged 20 to 50 costs $305 to $383 a month on the thrifty plan, $332 to $382 on low-cost, $404 to $479 on moderate, and $516 to $584 on liberal. A couple runs $631 to $1,009 across the same levels, and a family of four $1,025 to $1,685. These are not starvation budgets; the thrifty plan is the basis for SNAP benefits and still prices a nutritionally complete basket.',
          'The money tip hides in the gaps. Moving one adult from the moderate plan to the low-cost plan is worth roughly $72 to $97 a month depending on age and sex — call it about $900 a year — without eating worse, just shopping with a system. Against real take-home pay that matters: on £75,000 in London, take-home is £4,505 a month and about £1,461 is left after rent and essentials in our verified basket. A grocery saving of even £60 a month is 4% more savings capacity, every month, from the one bill you pay every week. Start by seeing your own month clearly with the [budget calculator](/tools/budget-calculator) and our [budgeting section](/budgeting).',
        ],
      },
      {
        heading: 'Step by step: the weekly system',
        paragraphs: [
          'Step 1: find your real number first. Add up supermarket and grocery payments from the last two months of statements and divide by two. Compare it with the USDA level for your household size. If you are above moderate, there is room to cut. If you are already near thrifty, your saving will come from waste, not from eating less — do not cut food you need.',
          'Step 2: set a weekly number, not a monthly one. Divide your target by 4.33. A $400 monthly target is about $92 a week, and a weekly cap is something you can actually feel at the till. The [Bureau of Labor Statistics put average household food-at-home spending at $6,491 in 2025](https://spendcheck.money/blog/how-much-to-spend-on-groceries/), about $541 a month — if your household is well above that for its size, the weekly cap is where the correction happens.',
          'Step 3: plan five dinners before you shop, from what is already in the fridge and pantry. Most grocery waste is buying a second of something you own, or ingredients for meals that never happen. A list built from a plan is the single highest-value habit in every study of food spending.',
          'Step 4: switch staples to store brands. The [CDC puts the saving from generic or store-brand items at 20% to 30% of a food bill](https://glistencredit.com/money/save-money-on-groceries). You do not need to switch everything — start with rice, oats, beans, frozen vegetables, canned fish and cleaning basics, where the product is the product.',
          'Step 5: compare unit prices, not sticker prices. The shelf tag shows cost per 100 grams or per litre; the bigger pack is not always cheaper per unit, especially on promotions. Thirty seconds per staple category, once, then repeat the winners.',
          'Step 6: separate groceries from eating out in your budget. USDA plans cover food at home only. If takeout hides inside the grocery line, you will think groceries are expensive when the real leak is restaurants — a different problem with a different fix, covered in our [family money section](/family) for household budgets.',
        ],
        bullets: [
          'Know your two-month average before setting any target.',
          'Weekly cap = monthly target ÷ 4.33, checked at the till.',
          'Five planned dinners, list built from the plan and the pantry.',
          'Store-brand staples first — CDC range is 20-30% of the bill.',
          'Unit price per 100g/litre beats sticker price every time.',
          'Groceries and eating out tracked as two separate lines.',
        ],
      },
      {
        heading: 'Worked example: $60 a month without changing the menu',
        paragraphs: [
          'A couple spends $1,420 on groceries over two months — $710 a month, between the USDA low-cost ($655) and moderate ($809) levels for two adults in October 2026. They set a $650 target, a cut of $60 a month, taken mostly from midweek top-up shops: one planned main shop a week, list in hand, top-ups only for milk and fresh items. Weekly cap: $650 ÷ 4.33 ≈ $150 a week. Over a year that is $720 kept, with the same dinners.',
          'Add the store-brand switch on staples. If $200 of their monthly basket is staples and store brands save 25% on that portion — inside the CDC 20-30% range — that is another $50 a month, $600 a year. Combined, the system is worth about $1,320 a year to this couple. Nobody can guarantee your figure; it depends where you start. But the direction is reliable because none of it depends on prices falling — it depends on planning, lists and unit prices, which you control. Feed the freed amount into the [savings goal calculator](/tools/savings-goal-calculator) and give it a job, or it will drift back into the trolley.',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works best for households spending above the USDA moderate level for their size, anyone doing frequent top-up shops, and anyone whose grocery line secretly contains takeout. It works in any city — the plan levels are US figures, but the method (target, weekly cap, plan, list, store brands, unit prices) travels; set your target from local prices instead. Our [cost of living calculator](/cost-of-living) shows how food sits inside your city basket.',
          'The limits matter. USDA plans assume every meal and snack is made at home and that you have time, storage and cooking facilities — shift workers, small kitchens and medical diets change the math, and nobody should cut below a nutritionally adequate level to hit a savings target. Thrifty is a floor with professional nutrition behind it, not a challenge to go under. Food prices also move: the USDA updates its plans monthly with inflation, so recheck your level each quarter rather than treating $650 as permanent. And if groceries are already lean, the bigger lever is probably rent or transport — see the [rent section](/rent) and our commute-cost guide in this pillar.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'How much should one person spend on groceries in 2027? On USDA October 2026 plans, roughly $305-$383 a month thrifty to $404-$479 moderate for one adult cooking at home. Treat those as the corridor and pick your level deliberately.',
          'Does meal planning really save money? Yes, mainly by cutting waste and duplicate buying. The plan does not need to be elaborate — five dinners and a list captures most of the value.',
          'Are store brands lower quality? For staples, usually the same product specification; the CDC saving estimate of 20-30% assumes like-for-like switching. Keep name brands where you genuinely taste a difference and switch where you do not.',
          'What if I have no time to cook every night? Batch-cook twice a week and freeze portions. The USDA basket assumes home cooking, not nightly cooking — the saving survives a batch system.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Find your two-month average, set a weekly cap one USDA level below where you are, shop from a five-dinner plan and a list, and switch staples to store brands. The worked example keeps about $1,320 a year.',
    },
    related: [
      { label: 'Budget Calculator', href: '/tools/budget-calculator', kind: 'calculator' },
      { label: 'How to Make a Budget That Works', href: '/budgeting/how-to-make-a-budget-that-works-2027', kind: 'guide' },
      { label: 'Cost of Raising a Family by City', href: '/family/cost-of-raising-a-family-by-city-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'lower-utility-bills-renters-2027',
    title: 'Lower Utility Bills in 2027: The Renter-Friendly Fixes That Pay',
    description:
      'Heating and cooling are the biggest home energy cost. US Department of Energy guidance: thermostat setbacks can save up to 10% a year on heating and cooling. Worked example and renter-safe steps.',
    excerpt:
      'You do not need to own the home to cut the bill. Thermostat habits, water temperature and lighting are renter-safe — and the percentages are official.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'Thermostat setback saving', value: 'Up to 10% a year', note: 'US Dept. of Energy, heating & cooling, 7-10°F for 8h/day' },
      { label: 'Heating + cooling share', value: 'About 32% of home energy', note: 'US Dept. of Energy Energy Saver guide' },
      { label: 'Water heating share', value: '14-25% of home energy', note: 'US Dept. of Energy' },
      { label: 'Worked example below', value: 'About $180-$300 a year', note: 'On a $180/month utility bill, combined steps' },
    ],
    sections: [
      {
        heading: 'The short answer: attack heating, cooling and hot water first',
        paragraphs: [
          'Utility advice fails when it starts with phone chargers. The money is in three places: heating and cooling, hot water, and lighting — in that order. The [US Department of Energy Energy Saver guide](https://www.energy.gov/sites/prod/files/2022-08/energy-saver-guide-2022.pdf) puts air conditioning and space heating together at about 32% of home energy use, the largest single slice, and water heating at 14-25% of the energy consumed in a home. Everything else is rounding error by comparison.',
          'The headline move is the thermostat. The Department of Energy says you can save as much as 10% a year on heating and cooling by turning the thermostat down 7-10°F for 8 hours a day in fall and winter, and up by the same in spring and summer — the hours you are asleep or at work. On a salary, that is found money: if your utilities average $180 a month, heating and cooling might be roughly $60-90 of it depending on climate and fuel, so a 10% cut there is $6-9 a month before you touch anything else. Small, but it repeats every month without effort once set. Check where utilities sit in your own month with the [budget calculator](/tools/budget-calculator) and our [budgeting section](/budgeting).',
        ],
      },
      {
        heading: 'Step by step: renter-safe, no landlord permission needed',
        paragraphs: [
          'Step 1: programme the thermostat, or build the habit manually. Set back 7-10°F while you sleep and while the home is empty; return to comfort temperature before you wake or arrive. If you have a smart thermostat, its schedule does this automatically. If you have a manual dial, a sticky note by the door beats good intentions. Renters: this needs no permission and changes nothing permanent.',
          'Step 2: turn the water heater down to 120°F (about 49°C), the warm setting the Department of Energy recommends. Water heating is 14-25% of home energy, and most tanks are set hotter than anyone needs, which wastes energy keeping water scalding all day and risks burns at the tap. If your lease or building controls the heater, ask the landlord — it saves them wear too. Households with specific health needs should check guidance for their situation before lowering stored-water temperature.',
          'Step 3: swap the most-used bulbs to LED. Lighting is a smaller slice than heating, but the switch is one-time and renters can take the bulbs when they leave. Target the bulbs that burn several hours a day — kitchen, living room, desk — not the cupboard light.',
          'Step 4: kill standby loads with power strips. TVs, consoles, chargers and home-office gear draw power while "off". One strip per entertainment or desk cluster, switched off at night, is the whole system. Do not put fridges, routers you depend on, or medical devices on switched strips.',
          'Step 5: read your tariff. Many electricity plans charge different prices by time of day, and some offer cheaper overnight or weekend rates. If yours does, shifting the washing machine, dishwasher and water heating timer into cheap hours cuts the bill without cutting usage. If you are on a flat rate, this step does nothing — check before you rearrange your life.',
          'Step 6: draught-proof what you can remove later. Removable window film, door draught excluders and heavy curtains are renter-safe and reversible. A home that leaks warm air makes the thermostat work overtime; sealing the worst gaps makes step 1 worth more.',
        ],
        bullets: [
          'Thermostat setback 7-10°F for 8 hours a day — up to 10% a year on heating and cooling (DOE).',
          'Water heater at 120°F / 49°C instead of factory-hot.',
          'LEDs in the five most-used fittings first.',
          'Power strips for entertainment and desk clusters, off at night.',
          'Time-of-use tariff? Shift laundry and dishwasher to cheap hours.',
          'Removable draught-proofing: film, excluders, curtains.',
        ],
      },
      {
        heading: 'Worked example: about $180-$300 a year on a $180 bill',
        paragraphs: [
          'Take a renter paying $180 a month in utilities, $2,160 a year. Suppose heating and cooling are about 40% of that bill in their climate — $72 a month. A disciplined setback saving close to the Department of Energy 10% figure on that slice is about $7 a month, $84 a year. Water heating at, say, 18% of the bill is about $32 a month; lowering an over-hot tank and using a little less hot water might reasonably save 10-15% of that slice, roughly $40-58 a year. LEDs in the main rooms and standby strips together might take another $5-8 a month, $60-96 a year. Total: roughly $180-$240 a year, and up to about $300 in a colder or hotter climate where heating and cooling dominate.',
          'Be honest about what this is: not a rent payment, but a real one — roughly a week of groceries for a couple, or a month of the subscription waste in our audit guide. The reason it belongs in a salary pillar is that it is permanent and effortless after setup, unlike most "hacks". Redirect it deliberately: add the monthly saving to your emergency fund with the [emergency fund calculator](/tools/emergency-fund-calculator), or check how it changes your city equation in the [salary vs city section](/salary-vs-city).',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works for renters and owners alike, best in homes with electric or gas heating, air conditioning, and a thermostat you control. It works least in mild climates, in buildings where heat is included in rent (then your lever is the rent negotiation in our [rent section](/rent), not the thermostat), and in homes already run efficiently.',
          'Limits, plainly: the 10% figure is an "as much as" from official guidance, not a guarantee — your saving depends on climate, insulation, fuel prices and how warm you kept the home before. Nobody should sit in a cold or overheated home to hit a savings number; health comes first, especially for babies, older people and anyone with a medical condition. Lowering stored hot-water temperature has hygiene considerations in some systems, so follow local guidance. And if your bill is dominated by a fixed standing charge rather than usage, behaviour changes shrink — then the lever is tariff choice, which our [banking section](/banking) approach to fees and contracts helps you read.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Does turning heating off and on waste more than leaving it low? For most homes, no — the Department of Energy setback guidance exists precisely because reheating uses less than maintaining temperature all day. Very well-insulated homes see smaller gains.',
          'What temperature should the water heater be? 120°F (about 49°C) is the commonly recommended warm setting. Check local health guidance for your system type before changing it.',
          'Are smart thermostats worth buying as a renter? Only if you can install and remove it without damage and will stay long enough. A schedule habit on a manual thermostat captures most of the same saving free.',
          'My utilities are included in rent. Anything to do? Your saving is at renewal: a home with included utilities is worth more, so compare total housing cost, not rent alone — our [rent affordability guide](/rent/how-much-rent-can-you-afford-2027) shows the math.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Set the thermostat back 7-10°F for 8 hours a day, water heater to 120°F, LEDs in main rooms, standby on strips. Official guidance supports up to 10% off heating and cooling; the worked example keeps roughly $180-$300 a year.',
    },
    related: [
      { label: 'Budget Calculator', href: '/tools/budget-calculator', kind: 'calculator' },
      { label: 'January Rent Renewal: Negotiate, Move or Absorb', href: '/rent/january-rent-renewal-negotiate-move-or-absorb-2027', kind: 'guide' },
      { label: 'How Much Rent Can You Afford?', href: '/rent/how-much-rent-can-you-afford-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'negotiate-salary-raise-2027',
    title: 'Negotiate a Bigger Raise in 2027: Beat the 3.1% Merit Budget',
    description:
      'Employers budgeted about 3.1% merit and 3.5% total increases for 2027 (Mercer). On $75,000, the gap between 3.1% and a negotiated 7% is $2,925 a year. Here is the method, with scripts.',
    excerpt:
      'The average 2027 merit budget is about 3.1%. A negotiated 7% on $75,000 is worth $2,925 a year more — every year, compounding into every future raise.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 8,
    heroStats: [
      { label: '2027 merit budget (average)', value: '3.1%', note: 'Mercer October Compensation Planning Survey, Dec 2026' },
      { label: '2027 total increase budget', value: '3.5%', note: 'Mercer; Conference Board and WorldatWork medians agree' },
      { label: 'On a $75,000 salary, 3.1% is', value: '$2,325 a year', note: 'Before tax' },
      { label: 'Negotiated 7% instead', value: '$5,250 a year', note: 'Gap vs merit average: $2,925 a year' },
    ],
    sections: [
      {
        heading: 'The short answer: know the budget you are negotiating against',
        paragraphs: [
          'Most raise conversations fail before they start because the employee does not know the envelope. For 2027, [Mercer\'s October Compensation Planning Survey](https://pronetworkhq.com/articles/2027-raise-budgets-holding-near-3-5-percent-how-to-prepare-your-pay-conversation/) puts the average projected merit increase budget at 3.1% (median 3%), with total increase budgets — merit plus promotions and market adjustments — averaging 3.5%. The Conference Board and WorldatWork land on the same 3.5% median total. Translation: if you ask for nothing, the system is designed to give you about 3%, and anything meaningfully above that has to come from a different pot — promotion, expanded role, or a market correction — which is exactly what your case should argue for.',
          'The money at stake is bigger than it looks because raises compound. On a $75,000 salary, 3.1% is $2,325 a year. A negotiated 7% is $5,250. The gap, $2,925 a year, repeats every year you stay, and every future percentage raise applies to the higher base. Over five years that single conversation is worth well over $15,000 before tax, plus higher pension contributions where they are salary-linked. Compare that with any other tip in this pillar: nothing else on this page pays like one good pay conversation. Know your current take-home first with the [salary after tax calculator](/salary-after-tax), and your market range from our [profession salary pages](/professions).',
        ],
      },
      {
        heading: 'Step by step: build the case before the budget closes',
        paragraphs: [
          'Step 1: time it before decisions lock. Employers set pay budgets months ahead; individual increases are usually decided before they take effect in January or April. A conversation in December or January, while your manager can still argue for you, beats a complaint after the letter arrives. If your cycle is different, ask HR when increase decisions are made and work backwards.',
          'Step 2: research the market rate for your role, level and city. Use salary data for your profession — our [profession hubs](/professions) show BLS median pay by occupation — plus job postings for the same role in your city, which reveal what your employer would pay a replacement. If you are below market, your ask is a market correction, which comes from a different budget than merit and is much easier for a manager to approve.',
          'Step 3: document measurable results. Revenue helped, costs cut, time saved, projects shipped, problems absorbed that used to need two people. Numbers beat adjectives: "cut report turnaround from two days to four hours" is a case; "worked really hard" is a feeling. Keep a running file all year so this step takes an hour, not a weekend of archaeology.',
          'Step 4: name a specific number, slightly above your target. "I would like to move to $80,000" anchors the discussion; "a decent raise" lets the 3.1% default answer for you. Ground the number in the market data and your results, not in your rent or your expenses — employers pay for value and market, not for need, however real the need is.',
          'Step 5: have the conversation in person or on a call, calm and factual, then follow up in writing with a short summary of what was discussed and when you will hear back. The written follow-up is what survives budget meetings you are not in.',
          'Step 6: if base pay is capped, negotiate the rest of the package — bonus, extra leave, training budget, title change, remote flexibility, or a written review date in six months with agreed targets. A title change alone can re-band your salary range for the next cycle.',
        ],
        bullets: [
          'Ask before increase decisions lock, not after the letter.',
          'Market rate for role + level + city, from data and live postings.',
          'Results with numbers: revenue, cost, time, scope absorbed.',
          'One specific number, grounded in market and value — never in expenses.',
          'Follow up in writing; agree the date you will hear back.',
          'Base capped? Bonus, leave, title, training, six-month review.',
        ],
      },
      {
        heading: 'Worked example: $75,000 to $80,250',
        paragraphs: [
          'An employee on $75,000 researches their role and finds comparable postings in their city at $78,000-$84,000, and their last year includes absorbing a departed colleague\'s reporting workload — scope the company did not backfill. They ask for $81,000, citing market range and expanded scope. The manager cannot reach that from the merit pot, but a market adjustment plus merit gets to $80,250 — a 7% increase. Versus the 3.1% default of $77,325, that is $2,925 a year more, about $244 a month before tax.',
          'Run it through take-home: at typical US deduction rates, roughly $170-$190 of that monthly gap lands in the account, every month, and the higher base lifts every future raise and any salary-linked pension or bonus percentage. Over five years, even with no further negotiation, the cumulative extra is around $15,000 gross. No subscription audit touches that. This is also why our [jobs section](/jobs) treats career moves as finance: changing employers is the other way to reset to market, and sometimes the honest answer is that the raise you need lives at another company.',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works best if you are below market, have expanded scope, or have measurable results — ideally two of the three. It works in most salaried roles; in unionised or fixed-scale public-sector roles, pay is set by agreement and the lever is grade progression or allowances instead. New starters inside their first year usually negotiate at offer stage or first review, not mid-cycle.',
          'Limits, honestly: survey budgets are averages across employers, not your employer\'s number, and a company in trouble may freeze pay regardless of your case. Asking carries a small social risk if done as an ultimatum — done as a factual market conversation, it is normal professional behaviour, and managers expect it. Never invent a competing offer; if the bluff is called, trust is gone. And a raise does not fix a city equation that does not work — if rent eats half your take-home, the [salary vs city guides](/salary-vs-city) may matter more than 4 extra percent.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'What is a good raise in 2027? Around 3-3.5% is the budgeted norm. Above roughly 4% usually signals a promotion, expanded role or market correction — which is why your case should argue one of those, not just performance.',
          'When should I ask? Before individual increase decisions are locked — for January cycles, that means December or early January conversations. Ask HR when decisions happen if you do not know.',
          'Should I mention my rent or bills? No. Ground the ask in market rate and measurable value. Your expenses are real, but they are not the employer\'s pricing input.',
          'What if they say no? Ask what would need to be true for yes, agree measurable targets and a review date in writing, and quietly test the market. A documented no with a date is still progress.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'The 2027 merit budget averages 3.1%. Bring market data, numbered results and one specific ask before budgets lock, and argue market correction or expanded scope — on $75,000, 7% instead of 3.1% is $2,925 a year, compounding.',
    },
    related: [
      { label: 'Salary After Tax Calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: 'Profession Salaries After Tax', href: '/professions', kind: 'guide' },
      { label: 'AI-Safe Jobs AI Cannot Cover', href: '/jobs/ai-safe-jobs-ai-cannot-cover-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'tax-withholding-w4-refund-trap-2027',
    title: 'The W-4 Refund Trap in 2027: Get Your Own Money Monthly, Not Yearly',
    description:
      'A big tax refund means you over-withheld all year, interest-free. Adjusting your W-4 with the IRS estimator can move $200 a month from refund to paycheck. Worked example and warnings.',
    excerpt:
      'A $2,400 refund is $200 a month you lent the government at 0%. The IRS estimator and a new W-4 move it back into your paycheck — carefully.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'Worked example refund', value: '$2,400 a year', note: 'Equals $200 a month over-withheld' },
      { label: 'Interest earned on overpayment', value: 'None', note: 'IRS: you do not earn interest on the amount you overpay' },
      { label: 'Tool to fix it', value: 'IRS Tax Withholding Estimator', note: 'Free, official, completes the W-4 steps for you' },
      { label: 'Safe target', value: 'Small refund or near $0', note: 'Not a bill — under-withholding can mean penalties' },
    ],
    sections: [
      {
        heading: 'The short answer: a big refund is a budgeting problem in disguise',
        paragraphs: [
          'A large tax refund feels like a bonus. It is not. It is your own salary, withheld too aggressively from every paycheck, returned months later with no interest — the [IRS says it plainly](https://www.irs.gov/newsroom/faqs-on-the-2020-form-w-4): if you have more tax withheld than necessary, you get the money back as a refund, but you do not earn interest on the amount you overpay. Meanwhile the monthly version of that money could have been clearing a card balance, filling an emergency fund, or simply making the month end without stress.',
          'The fix is administrative, not clever: run the official [IRS Tax Withholding Estimator](https://www.irs.gov/individuals/tax-withholding-estimator-faqs), which uses your filing status, income, adjustments, deductions and credits to estimate your liability and tells you exactly what to put on a new Form W-4, then give that W-4 to your employer. Done early in the year, the correction spreads across the remaining paychecks. This guide is US-specific — other countries mostly withhold accurately through employer systems — and it is education, not tax advice. Our [tax section](/tax) covers the international comparisons.',
        ],
      },
      {
        heading: 'Step by step: adjust withholding safely',
        paragraphs: [
          'Step 1: look at last year. If your refund was large — say over $1,000 — and nothing big changed (marriage, child, second job, side income), you are probably over-withholding by roughly refund ÷ 12 each month. A $2,400 refund implies about $200 a month too much withheld.',
          'Step 2: gather the inputs the estimator wants: your most recent pay statement, other income, and last year\'s return. The [IRS estimator FAQs](https://www.irs.gov/individuals/tax-withholding-estimator-faqs) confirm it does not ask for your name, Social Security number, address or bank details.',
          'Step 3: run the estimator and choose your target. It can aim for a $0 refund; most people should aim for a small refund instead — a buffer of a few hundred dollars protects against income changes during the year. The estimator translates your target into W-4 entries: Step 3 to reduce withholding (credits reduce tax dollar-for-dollar), Step 4(c) to increase it per paycheck.',
          'Step 4: submit the new W-4 to your employer, not the IRS. Payroll applies it from a following pay period. Check the next payslip to confirm federal withholding actually changed by roughly the expected amount.',
          'Step 5: give the freed money a job immediately — an automatic transfer on payday to savings or debt. Withholding adjustment without a destination just becomes slightly larger spending, and the tip evaporates. The [savings goal calculator](/tools/savings-goal-calculator) turns $200 a month into a dated target.',
          'Step 6: recheck after any life change. Marriage, a child, a second job, a spouse starting work, or new side income all change the right withholding. The [IRS guidance on checking withholding](https://www.irs.gov/newsroom/checking-withholding-can-help-taxpayers-decide-if-they-need-to-give-their-employer-a-new-w-4) lists large refunds and large bills as the trigger to recheck.',
        ],
        bullets: [
          'Last refund over $1,000 with no life change? You are likely over-withholding.',
          'Use the official IRS estimator with a recent payslip in hand.',
          'Aim for a small refund buffer, not exactly $0.',
          'New W-4 goes to your employer; verify on the next payslip.',
          'Auto-transfer the freed amount on payday, same day.',
          'Recheck after marriage, children, second jobs or side income.',
        ],
      },
      {
        heading: 'Worked example: $200 a month back into the paycheck',
        paragraphs: [
          'An employee earning $75,000 received a $2,400 federal refund last year and expects the same this year. That is $200 a month over-withheld. They run the estimator, choose a target refund of about $300 as a buffer, and file a new W-4 that reduces withholding by about $175 a month. Take-home pay rises $175 a month immediately; the expected refund falls to roughly $300.',
          'What is that worth? If the $175 a month goes against a credit card balance instead of waiting for refund season, it avoids a year of interest on a growing average balance — at typical card APRs, easily $150-$250 of interest avoided in the first year alone, and the debt clears months earlier. If it goes to an emergency fund, $175 × 12 = $2,100 a year builds the cushion our [emergency fund guide](/saving/emergency-fund-how-much-do-you-need-2027) sizes for your city. Either way, the same salary suddenly works harder, which is the entire LivWorthy equation: check yours with the [salary after tax calculator](/salary-after-tax).',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works for US employees with a large, predictable refund and stable income. It needs care — or professional advice — if you have multiple jobs, a working spouse, significant side or investment income, or big credits and deductions; the estimator handles many of these, but the more moving parts, the wider your buffer should be. Self-employed readers are outside W-4 entirely and should look at estimated payments instead.',
          'The hard limit: do not under-withhold. Entering more on Step 3 than the estimator recommends can leave you owing tax at filing, and owing too much can trigger underpayment penalties — the estimator itself warns that entering a higher Step 3 value than recommended may cause you to owe. Some people also deliberately over-withhold as forced saving because they know a monthly $200 would leak away; that is a legitimate behavioural choice, just make it knowingly, at 0% interest, rather than by default. State withholding is separate — check your state form too.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'Is a big refund bad? Not morally — but it means your monthly budget ran tighter than necessary all year, interest-free. If the month feels hard and the refund feels like rescue, the timing is the problem.',
          'How close to $0 should I aim? A small refund of a few hundred dollars is the prudent target for most employees. Exactly $0 leaves no room for a mid-year income change.',
          'Can I change my W-4 more than once a year? Yes — you can submit a new W-4 to your employer whenever your situation changes. Recheck after major life or income changes.',
          'Does this apply outside the US? Mostly no. Many countries reconcile withholding through the employer accurately during the year. The principle — check you are not lending your salary interest-free — still applies wherever refunds are large.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'A $2,400 refund is $200 a month over-withheld at 0% interest. Run the IRS estimator, file a new W-4 aiming for a small buffer refund, and auto-transfer the freed amount on payday.',
    },
    related: [
      { label: 'Salary After Tax Calculator', href: '/salary-after-tax', kind: 'calculator' },
      { label: '2027 Tax Brackets and Your January Paycheck', href: '/tax/2027-tax-brackets-january-paycheck', kind: 'guide' },
      { label: 'Emergency Fund: How Much Do You Need?', href: '/saving/emergency-fund-how-much-do-you-need-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'avoid-bank-fees-overdraft-2027',
    title: 'Avoid Bank Fees in 2027: The Overdraft Settings That Cost $35 a Tap',
    description:
      'Overdraft fees run about $35 per item. Opting out of debit overdraft coverage, alerts and a small buffer can save hundreds a year. CFPB guidance, worked example and limits.',
    excerpt:
      'A $4 coffee can cost $35 or more if it overdrafts. The settings that cause that are optional — here is how to switch them off safely.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'Typical overdraft fee', value: 'About $35 per item', note: 'CFPB consumer guidance' },
      { label: 'Worked example below', value: '$420 a year saved', note: 'One overdraft a month avoided' },
      { label: 'Key setting', value: 'Debit overdraft opt-in', note: 'Bank cannot charge it unless you opted in (US rule)' },
      { label: 'Buffer that prevents most fees', value: '$100-$200 cushion', note: 'Kept in checking, untouched' },
    ],
    sections: [
      {
        heading: 'The short answer: the most expensive bank fee is optional',
        paragraphs: [
          'Bank fees feel like weather — unavoidable. The biggest one is not. An overdraft fee, typically about $35 per item according to [CFPB consumer guidance](https://www.consumerfinance.gov/archive/blog/student-banking-101/), is charged when you spend more than your balance and the bank covers the shortfall. A $4 coffee can end up costing $35 or more. Crucially, for ATM withdrawals and most debit card transactions in the US, the bank cannot charge that fee unless you have opted in to overdraft coverage. Many people opted in years ago, at account opening, without understanding they were buying $35 taps.',
          'The CFPB has long raised concerns that overdraft costs are hard to anticipate and avoid, and its research found consumers who opt in end up with more costs and more involuntary account closures. Put against a paycheck, one overdraft a month is $420 a year — real money on any salary, and pure loss: you bought nothing with it. Our [banking section](/banking) covers account types and currency costs; this guide is the fee-avoidance system. Check your take-home baseline with the [salary after tax calculator](/salary-after-tax) so you know what the fees are eating.',
        ],
      },
      {
        heading: 'Step by step: switch off the fee machine',
        paragraphs: [
          'Step 1: check your overdraft opt-in status and consider opting out for debit and ATM transactions. With opt-out, a debit purchase that exceeds your balance is simply declined — embarrassing at a till, but free — instead of approved with a $35 fee. The [CFPB guide to managing a checking account](https://files.consumerfinance.gov/f/201602_cfpb_consumer-guide-to-managing-your-checking-account.pdf) explains the opt-in choice and the alternatives. Note: opting out does not stop fees on checks or scheduled payments that bounce; those are separate.',
          'Step 2: build a small buffer and pretend it is zero. Keep $100-$200 in checking that you never count as spendable. Most overdrafts are timing accidents — a bill landing a day before payday — and a buffer absorbs exactly those. This is separate from your emergency fund; it is account padding.',
          'Step 3: turn on low-balance alerts. A text or app alert at, say, $150 gives you a day to move money or pause spending. Alerts are free at virtually every bank and are the cheapest fee insurance that exists.',
          'Step 4: link savings as backup, knowing the terms. Many banks will pull from linked savings to cover a shortfall, usually for a much smaller transfer fee than an overdraft fee — or none. Read the transfer fee before relying on it, and keep enough in savings for it to work.',
          'Step 5: audit the other fees quarterly. Monthly service fees waived by direct deposit or minimum balance, out-of-network ATM fees, paper statement fees, foreign transaction percentages. Our [hidden bank and card fees abroad guide](/banking/hidden-bank-card-fees-abroad-2027) covers the travel side; the domestic audit is the same habit.',
          'Step 6: align bill dates with payday where providers allow it. Moving two or three big direct debits to just after payday removes the classic end-of-month overdraft cluster without changing what you spend.',
        ],
        bullets: [
          'Check debit/ATM overdraft opt-in status; opting out makes overdrafts decline free.',
          '$100-$200 checking buffer treated as zero.',
          'Low-balance alerts on, threshold above your biggest bill.',
          'Linked savings backup, transfer fee read first.',
          'Quarterly fee audit: service, ATM, statement, foreign transaction.',
          'Bill dates moved to just after payday where possible.',
        ],
      },
      {
        heading: 'Worked example: $420 a year from one fee a month',
        paragraphs: [
          'A worker paid monthly overdrafts about once a month — usually a subscription or bill landing before payday. At about $35 per item, that is roughly $420 a year in fees. They opt out of debit overdraft coverage, set a $150 low-balance alert, move two bill dates to after payday, and build a $150 buffer over two months. The timing accidents still happen occasionally, but now they produce a declined tap or an alert, not a fee. Saving: about $420 a year, minus nothing — the buffer is still their money.',
          'Add the service-fee check. If their account charges $12 a month waived by direct deposit and their salary was not being paid into it, fixing that is another $144 a year. Combined, roughly $564 a year recovered from settings, not sacrifice. Send it somewhere deliberate: the [debt payoff calculator](/tools/debt-payoff-calculator) if a balance exists, or the [emergency fund calculator](/tools/emergency-fund-calculator) if it does not. And if fees keep happening because the month genuinely does not add up, that is a budget structure problem — start with [why your salary runs out before month-end](/budgeting/why-your-salary-runs-out-before-month-end-2027).',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works for anyone who has paid even one overdraft or service fee in the last year, and especially for monthly-paid workers whose bills cluster before payday. The opt-in rule described is US-specific; other countries structure overdrafts differently — arranged overdrafts with interest, for example — but the buffer, alerts and bill-date steps work everywhere.',
          'Limits, plainly: opting out means some purchases decline, which can mean a missed payment if a debit card pays an essential bill — keep essentials on a payment method with the buffer behind it. Opting out does not prevent fees on bounced checks or failed scheduled payments, and a negative balance still must be repaid promptly to avoid account closure. A buffer only works if you truly leave it alone. And no setting fixes spending above income; it only stops the bank charging you $35 for noticing.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'What does opting out of overdraft coverage actually do? For ATM and most debit transactions, purchases exceeding your balance decline instead of being approved with a fee. Checks and scheduled payments can still bounce and incur fees.',
          'How big should the buffer be? $100-$200 covers most timing accidents. If your largest bill is bigger than that, set the alert threshold above it and grow the buffer toward one bill.',
          'Will alerts and buffers hurt my credit? No. Bank account management does not build or damage credit scores; unpaid negative balances sent to collections are the risk, which the buffer helps prevent.',
          'Is a no-fee account always better? Not automatically — check ATM access, foreign transaction fees and deposit protection. The cheapest account is the one whose fee schedule matches how you actually bank.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Check your debit overdraft opt-in, keep a $100-$200 buffer, turn on low-balance alerts and move bill dates after payday. One $35 fee a month avoided is $420 a year kept.',
    },
    related: [
      { label: 'Budget Calculator', href: '/tools/budget-calculator', kind: 'calculator' },
      { label: 'Hidden Bank and Card Fees Abroad', href: '/banking/hidden-bank-card-fees-abroad-2027', kind: 'guide' },
      { label: 'Banking and Currency Conversion Basics', href: '/banking/banking-and-currency-conversion-basics-2027', kind: 'guide' },
    ],
  },
  {
    slug: 'cut-commute-cost-2027',
    title: 'Cut Your Commute Cost in 2027: What a Mile Really Costs Your Salary',
    description:
      'AAA puts a new car at $12,863 a year, about 86 cents a mile at 15,000 miles. Cutting 3,000 commute miles a year saves roughly $900-$2,580 depending how you count. Method and worked example.',
    excerpt:
      'Fuel is only about 17 cents of the 86-cent mile. Once you price the whole mile, commute choices — days, distance, car size — become salary decisions.',
    date: '2026-12-15',
    category: 'Money Tips',
    readingMinutes: 7,
    heroStats: [
      { label: 'New car, all-in cost', value: '$12,863 a year', note: 'AAA Your Driving Costs 2026, 15,000 miles' },
      { label: 'All-in cost per mile', value: 'About 86 cents', note: 'AAA 2026, at 15,000 miles a year' },
      { label: 'Fuel alone', value: '17.3 cents a mile', note: 'AAA 2026; maintenance/repairs/tires 11.7 cents' },
      { label: 'Worked example below', value: 'About $900-$2,580 a year', note: 'Cutting 3,000 commute miles, cash vs all-in' },
    ],
    sections: [
      {
        heading: 'The short answer: price the whole mile, not just the fuel',
        paragraphs: [
          'Most people price driving by the fuel gauge. That understates the cost by a factor of five. [AAA\'s Your Driving Costs 2026 study](https://newsroom.aaa.com/wp-content/uploads/2026/09/AAA_YDC-Fact-Sheet_2026.pdf) puts the average new car at $12,863 a year to own and operate at 15,000 miles — $1,071.92 a month, about 86 cents a mile — counting depreciation ($4,422 a year), finance, insurance, fuel at 17.3 cents a mile, maintenance, repairs and tires at 11.7 cents, plus taxes and registration. Fuel is barely a fifth of the true mile.',
          'That changes commute math completely. A 30-mile round trip, five days a week, is about 7,500 commute miles a year before any other driving. At fuel-only thinking that looks like roughly $1,300 a year; at all-in cost it is closer to $6,450 of the car\'s annual cost attributable to commuting. You do not need to sell the car to use this — you need it to judge choices: one remote day a week, a smaller car next time, a home 5 miles closer, a transit pass for part of the week. Each is a salary decision wearing a transport costume. See how transport sits in your city budget with the [cost of living calculator](/cost-of-living) and our [budgeting section](/budgeting).',
        ],
      },
      {
        heading: 'Step by step: cut miles before you cut comfort',
        paragraphs: [
          'Step 1: measure your real commute miles. Round-trip distance × days in office × working weeks (use 48 to allow leave). Write the number down; most people have never seen it. A 24-mile round trip, 5 days, 48 weeks is 5,760 miles a year.',
          'Step 2: price it two ways. Cash cost per mile — fuel plus maintenance, repairs and tires, about 29 cents a mile on AAA 2026 figures — is what you save immediately by not driving a mile. All-in cost, about 86 cents, is what a mile costs over the car\'s life including depreciation and insurance. Use cash cost for weekly choices, all-in for car and housing choices.',
          'Step 3: remove one commute day if your job allows any remote or compressed pattern. One day in five is a 20% cut in commute miles with zero lifestyle loss. If remote is impossible, look at carpooling two days a week, or transit for the days parking is expensive.',
          'Step 4: shrink the car at replacement time, not before. AAA category figures run from about 62 cents a mile for a small sedan to $1.10 for a half-ton pickup at 15,000 miles. Choosing one size down at natural replacement is worth thousands a year; selling a working car early to save fuel usually is not.',
          'Step 5: count parking and tolls honestly. In many cities they rival fuel. A transit pass that looks expensive against fuel alone often wins against fuel plus parking plus the cash cost of miles.',
          'Step 6: when you next move home, price distance. Five miles closer each way is 10 miles a day, about 2,400 miles a year — roughly $700 cash and up to about $2,060 all-in. That is rent you can afford to pay for location, or savings if you keep rent flat. Our [rent section](/rent) and [relocation cost calculator](/tools/relocation-cost-calculator) run that trade properly.',
        ],
        bullets: [
          'Commute miles = round trip × office days × 48 weeks. Write it down.',
          'Cash mile ≈ 29 cents (fuel + upkeep); all-in mile ≈ 86 cents (AAA 2026).',
          'One remote/carpool/transit day a week cuts commute miles 20%.',
          'Downsize the car at natural replacement, not early.',
          'Parking and tolls counted next to fuel, every time.',
          'Next move: 5 miles closer ≈ 2,400 miles a year not driven.',
        ],
      },
      {
        heading: 'Worked example: one remote day a week',
        paragraphs: [
          'A worker drives a 25-mile round trip, 5 days a week, 48 weeks: 6,000 commute miles a year. Their employer allows one remote day a week. New commute: 4,800 miles. Miles not driven: 1,200 a year. Cash saving at about 29 cents a mile (fuel 17.3 + upkeep 11.7, AAA 2026): about $348 a year, plus any parking saved — at $8 a day parking, another $384, taking cash saved to roughly $732. All-in, at 86 cents, those miles represent about $1,032 of annual car cost avoided over the car\'s life, because fewer miles also means slower depreciation and later replacement.',
          'Scale it: cutting 3,000 miles a year — two remote days, or a closer home, or a job change — is about $870 cash and up to $2,580 all-in. On a $75,000 salary that all-in figure rivals the entire average merit raise. This is why commute belongs in a salary pillar: it is one of the few five-figure-adjacent costs you can renegotiate without asking your employer for anything. Redirect the cash part monthly with the [savings goal calculator](/tools/savings-goal-calculator), and check the bigger picture in our [salary vs city section](/salary-vs-city), where transport sits next to rent in the city equation.',
        ],
      },
      {
        heading: 'Who this works for, and the limits',
        paragraphs: [
          'This works best for drivers with commutes over about 10 miles each way, anyone with remote or hybrid flexibility, and anyone choosing a next car or next home. It works least for shift workers with no transit alternative, rural drivers, and people whose car is already old and cheap to run — their cash mile is lower and depreciation mostly done.',
          'Limits, plainly: AAA figures describe a new car over five years and 75,000 miles; your older car costs less per mile, so use the cash-mile figure for your decisions and treat 86 cents as the new-car benchmark, not your personal rate. Fixed costs — insurance, registration, finance — do not fall when you drive less unless you sell the car, so do not claim the full all-in saving as cash. Remote days are an employer decision, not a right, in most roles. And never cut safety maintenance to save money; deferred brakes and tires are the most expensive saving in motoring.',
        ],
      },
      {
        heading: 'Frequently asked questions',
        paragraphs: [
          'What does a mile of driving really cost? About 86 cents all-in for an average new car at 15,000 miles a year (AAA 2026); fuel alone is 17.3 cents and fuel plus upkeep about 29 cents — the right figure for weekly choices.',
          'Is the IRS mileage rate my cost? No. The IRS standard mileage rate is a tax figure for qualifying business driving, and commuting to a regular job generally does not qualify. It is not a measure of what your car costs you.',
          'Should I sell my car and use transit? Only after pricing both fully: car all-in cost versus pass plus occasional rentals and rides, plus the value of your time. In dense cities transit often wins; in spread-out ones it often cannot.',
          'Does a shorter commute justify higher rent? Sometimes. Price the miles: 2,400 miles a year is roughly $700 cash and up to about $2,060 all-in, which is the location premium that breaks even before counting your time.',
        ],
      },
    ],
    callout: {
      title: 'The one-line version',
      text: 'Price the whole mile: about 29 cents cash, 86 cents all-in for a new car (AAA 2026). One remote day a week on a 25-mile round trip keeps roughly $732 cash a year; 3,000 miles cut is up to about $2,580 all-in.',
    },
    related: [
      { label: 'Relocation Cost Calculator', href: '/tools/relocation-cost-calculator', kind: 'calculator' },
      { label: 'How Much Rent Can You Afford?', href: '/rent/how-much-rent-can-you-afford-2027', kind: 'guide' },
      { label: 'Cost of Moving to a New City', href: '/travel/cost-of-moving-to-a-new-city-2027', kind: 'guide' },
    ],
  },
{
  "slug": "high-yield-savings-switch-2027",
  "title": "The 2027 Savings Switch: $401 a Year More on Every $10,000 Sitting Idle",
  "description": "The average US savings account pays 0.39% APY (FDIC) while top high-yield accounts pay about 4.40% with no conditions. On $10,000 that is $39 a year versus $440 — here is the switch, step by step, with the traps named.",
  "excerpt": "Your emergency fund is probably earning 0.39%. The same money, in a high-yield savings account, earns about 4.40% — $401 a year more on $10,000, for one afternoon of switching.",
  "date": "2026-12-18",
  "category": "Money Tips",
  "readingMinutes": 7,
  "heroStats": [
    {
      "label": "Average US savings APY",
      "value": "0.39%",
      "note": "FDIC national average, November 2026"
    },
    {
      "label": "Top no-condition high-yield APY",
      "value": "~4.40%",
      "note": "Dated 17 December 2026; variable, check before opening"
    },
    {
      "label": "Worked example, $10,000",
      "value": "+$401 a year",
      "note": "$440 at 4.40% versus $39 at 0.39%"
    },
    {
      "label": "Deposit protection",
      "value": "$250,000",
      "note": "FDIC per depositor, per bank, per ownership category"
    }
  ],
  "sections": [
    {
      "heading": "In short",
      "paragraphs": [
        "If your savings sit in the account your bank gave you when you opened your checking account, they are almost certainly earning the national average: [0.39% APY, according to the FDIC](https://www.wsj.com/buyside/personal-finance/banking/high-yield-savings-rates-today-12-17-2026). Top high-yield savings accounts pay around 4.40% with no conditions attached, and headline offers reach 5.00% with strings. That gap — roughly eleven times the interest — is the single easiest raise available to most salaried households in 2027, because it needs no employer, no negotiation and no lifestyle change."
      ],
      "bullets": [
        "The gap: 0.39% average versus about 4.40% top no-condition high-yield APY, both dated December 2026.",
        "The money: on $10,000, that is $39 a year versus $440 — $401 more, every year the gap holds.",
        "The safety: FDIC insurance covers $250,000 per depositor, per bank — the same protection as a branch bank.",
        "The catch: rates are variable, headline 5.00% offers carry direct-deposit and promo conditions, and interest is taxed as ordinary income.",
        "The method: check your current APY, pick a no-condition account, move the emergency fund, keep one month of bills in checking. One afternoon."
      ]
    },
    {
      "heading": "The strategy: your savings rate is part of your salary",
      "paragraphs": [
        "Think of it in paycheck terms. On a $100,000 New York salary, take-home pay is $5,894 a month and about $1,573 a month is left after rent and essentials in our [NYC flagship breakdown](/guides/nyc-100k). A household that has saved a $15,000 emergency fund and leaves it at 0.39% earns $58.50 a year on it. The same $15,000 at 4.40% earns $660 — about $601.50 more, or roughly 38% of one month's entire savings capacity, paid by the bank instead of by you. Run your own take-home first with the [salary after tax calculator](/salary-after-tax), then check what your saved money is actually earning.",
        "Why does the gap exist? Because big banks do not need to compete for deposits they already hold, while online banks do. The Federal Reserve [raised its target range to 4.00%–4.25% on 9 December 2026](https://www.wsj.com/buyside/personal-finance/banking/high-yield-savings-rates-today-12-17-2026), its second rise of the year, and online savings yields followed it up — the average branch rate barely moved. Inflation was 3.7% in November 2026, so 0.39% loses about 3.3% of buying power a year while 4.40% roughly keeps pace. Idle cash at the average rate is not standing still; it is shrinking politely."
      ]
    },
    {
      "heading": "Step by step: the one-afternoon switch",
      "paragraphs": [
        "Step 1: find your current APY. It is on your statement or in your banking app, usually under account details. If it starts with 0.0 or 0.1, you have found the problem. Write the number down — you cannot judge a switch without the before figure.",
        "Step 2: decide what the money is for. Money you need within days — next month's rent, bills in transit — stays in checking. Money that exists for emergencies, a tax bill, a house deposit or a planned purchase in 2027 is savings-account money. Our [emergency fund guide](/saving/emergency-fund-how-much-do-you-need-2027) sizes the fund; this tip prices where it sits.",
        "Step 3: choose on the ongoing rate, not the headline. As of 17 December 2026, [the best high-yield rate reaches 5.00% APY but with strict qualifying criteria, including $1,500 in a bundled checking account and $1,500 in monthly direct deposits](https://www.wsj.com/buyside/personal-finance/banking/best-high-yield-savings-account). No-condition accounts around 4.40% exist and keep paying after any promo ends. A 4.40% you actually receive beats a 5.00% you qualify for twice a year.",
        "Step 4: verify insurance before you move a cent. The account must be FDIC-insured (banks) or NCUA-insured (credit unions) — [coverage is $250,000 per depositor, per bank, per ownership category](https://www.bankrate.com/banking/savings/best-high-yield-interests-savings-accounts/?cq_cmp=24227819976&gad_campaignid=24227819976&gad_source=5&gclid=EAIaIQobChMIsKL0693dlwMVT1RHAR1ZJRR9EAAYASACEgLTTvD_BwE&mf_ct_campaign=&pid=sem_savings_google_sp&prods=&sortprods=&utm_adgid=199721364603&utm_adid=824082426211&utm_bucket=&utm_campaign=sem_savings_google_sp&utm_cmpid=24227819976&utm_devicemdl=&utm_dvc=m&utm_googleclickid=EAIaIQobChMIsKL0693dlwMVT1RHAR1ZJRR9EAAYASACEgLTTvD_BwE&utm_medium=cpc&utm_mt=e&utm_ntwk=s&utm_source=google&utm_term=best%20savings%20account%20rates&utm_tgtid=kwd-165793382). If a \"savings\" product cannot name its insurer, it is not a savings account.",
        "Step 5: open, link, transfer, and set the automation. Link your checking account, move the emergency fund, and point your payday savings transfer at the new account so every future month's saving lands at the higher rate automatically. Keep the old account open with a small balance if closing it would break direct debits — an empty account earning 0.39% on $50 costs you nothing.",
        "Step 6: diary a twice-yearly rate check. High-yield rates are variable and banks cut them quietly. Ten minutes every six months — compare your APY with the current top no-condition rate, switch again only if the gap exceeds about half a point — keeps the raise permanent."
      ],
      "bullets": [
        "Current APY written down before anything moves.",
        "Only true savings move; one month of bills stays in checking.",
        "Ongoing no-condition rate chosen over conditional headline rate.",
        "FDIC or NCUA insurance verified on the bank's own site.",
        "Payday transfer repointed so new savings earn the higher rate.",
        "Six-month rate check in the diary."
      ]
    },
    {
      "heading": "Worked example: $10,000, three ways",
      "paragraphs": [
        "Here is the same $10,000 for one year at December 2026 rates, before tax:"
      ],
      "table": {
        "headers": [
          "Where the $10,000 sits",
          "APY",
          "Interest in a year",
          "Versus average"
        ],
        "rows": [
          [
            "Average US savings account (FDIC)",
            "0.39%",
            "$39",
            "—"
          ],
          [
            "Top no-condition high-yield account",
            "~4.40%",
            "$440",
            "+$401"
          ],
          [
            "Headline promo rate, conditions met",
            "5.00%",
            "$500",
            "+$461, if you qualify every month"
          ]
        ]
      },
      "bullets": [
        "Tax takes a slice: interest is ordinary income, so at a 22% marginal rate the $401 gain is about $313 after federal tax — still a real raise.",
        "Scale it honestly: $5,000 gains about $200 a year; $25,000 gains about $1,002. The tip grows with the fund you have already built.",
        "Compare it with earning: $401 after no extra hours is worth roughly a $515 gross raise at typical withholding — without asking anyone."
      ]
    },
    {
      "heading": "Who this works for, and the limits",
      "paragraphs": [
        "This works for anyone holding more than about $2,000 in a low-rate account — below that, the gain is under $80 a year and your time is better spent on the [subscription audit](/money-tips/subscription-audit-cancel-unused-2027) or the rent line. It works best for emergency funds and 2027 goal money: deposits, tax bills, tuition, a car replacement. Our [sinking funds guide](/saving/sinking-funds-and-high-yield-savings-2027) shows how to split one high-yield account into named goals, and the [savings goal calculator](/tools/savings-goal-calculator) shows what the higher rate does to your target date.",
        "The limits, plainly. Rates are variable: 4.40% today can be 3.90% by spring if the Fed reverses, and no honest guide can promise otherwise. Promotional rates expire and conditions bite — miss the direct-deposit requirement and the 5.00% can collapse to a fraction. Transfers between banks take one to three business days, so this is not same-day money; that is exactly why one month of bills stays in checking. Interest is taxable every year, unlike retirement-account growth. And if you carry credit-card debt at 20%-plus APR, paying it down beats any savings rate — clear the card first, then switch the savings."
      ]
    },
    {
      "heading": "Frequently asked questions",
      "paragraphs": [
        "Is a high-yield savings account safe? Yes, if it is FDIC-insured (or NCUA for credit unions): deposits are protected up to $250,000 per depositor, per bank, per ownership category — identical to a branch bank.",
        "Why does my bank pay only 0.39%? Because it can. The FDIC national average is 0.39% (November 2026) while online banks competing for deposits pay around 4.40% with no conditions, dated 17 December 2026.",
        "How much more will I actually make? On $10,000, about $401 a year before tax ($440 at 4.40% versus $39 at 0.39%). At a 22% marginal tax rate, roughly $313 after federal tax.",
        "Should I chase the 5.00% headline rate? Only if you will meet its conditions every month — typically $1,500 in bundled checking plus $1,500 in monthly direct deposits. Otherwise the no-condition 4.40% pays more in real life."
      ]
    }
  ],
  "callout": {
    "title": "The one-line version",
    "text": "Average savings pay 0.39% (FDIC); top no-condition high-yield accounts pay about 4.40%. Move the emergency fund once and every $10,000 earns $401 a year more — then repoint your payday transfer and check the rate twice a year."
  },
  "related": [
    {
      "label": "Savings Goal Calculator",
      "href": "/tools/savings-goal-calculator",
      "kind": "calculator"
    },
    {
      "label": "Emergency Fund: How Much Do You Need?",
      "href": "/saving/emergency-fund-how-much-do-you-need-2027",
      "kind": "guide"
    },
    {
      "label": "Sinking Funds and High-Yield Savings",
      "href": "/saving/sinking-funds-and-high-yield-savings-2027",
      "kind": "guide"
    },
    {
      "label": "Avoid Bank Fees in 2027",
      "href": "/money-tips/avoid-bank-fees-overdraft-2027",
      "kind": "guide"
    }
  ]
},
{
  "slug": "last-5-days-christmas-bnpl-january-trap-2027",
  "title": "Last 5 Days Before Christmas: A Money Cap That Stops the BNPL January Trap in 2027",
  "description": "Five days out, the risk is not one big gift — it is four small buy-now-pay-later plans landing in January. Set one cash cap today: $250 is 4.2% of a $100K New York month's net pay, while average 2026 holiday debt reached $1,240.",
  "excerpt": "Christmas is five days away. Cap everything left to buy at one cash number today, keep it off buy-now-pay-later, and January stays yours.",
  "date": "2026-12-20",
  "category": "Money Tips",
  "readingMinutes": 7,
  "heroStats": [
    {
      "label": "Took on holiday debt, 2026",
      "value": "26% of Americans",
      "note": "LendingTree, surveyed 9–13 December 2026; down from 37% in 2025"
    },
    {
      "label": "Average holiday debt, 2026",
      "value": "$1,240",
      "note": "Up from $1,223 in 2025; 34% of borrowers used buy now, pay later"
    },
    {
      "label": "Plan to use BNPL for gifts",
      "value": "38% of shoppers",
      "note": "NerdWallet 2026 Holiday Spending Report, via USA Today"
    },
    {
      "label": "Worked 5-day cap",
      "value": "$250 cash",
      "note": "4.2% of $5,894 net pay on $100,000 in New York; about 16% of savings room"
    }
  ],
  "sections": [
    {
      "heading": "In short",
      "paragraphs": [
        "Five days before Christmas, most budgets do not break on one expensive present. They break on the tail: the extra gift, the bigger food shop, travel extras, wrapping, tips and one last online order split into four painless payments. Each decision feels small. Together they become January's bill. The fix is one cap, in cash, covering everything still to buy — set today, while you are calm."
      ],
      "bullets": [
        "Fewer people borrowed this year, but borrowers owe more: [26% of Americans took on holiday debt in 2026, down from 37% in 2025, while the average amount rose from $1,223 to $1,240](https://www.lendingtree.com/debt-consolidation/holiday-debt-survey/).",
        "Buy now, pay later is now the second-biggest source of that debt: [34% of holiday borrowers used BNPL, behind credit cards at 58%](https://www.lendingtree.com/debt-consolidation/holiday-debt-survey/), and 52% expect to take at least three months to clear what they borrowed.",
        "The January trap is visible in advance: [38% of holiday shoppers planned to use BNPL, and 38% of those users expected they would not make payments in full and on time](https://www.usatoday.com/story/money/retail/2026/12/07/buy-now-pay-later-holiday-shopping-debt/93036634007/).",
        "Size the cap from take-home pay. On $100,000 in New York City, net pay is $5,894 a month and typical rent is about $2,729, leaving roughly $1,573 of savings room. A $250 five-day cap is 4.2% of net pay.",
        "If it does not fit inside the cap in cash, it does not go on BNPL either. Splitting a purchase changes the due dates, not the total."
      ]
    },
    {
      "heading": "The strategy: one cap for the last five days, nothing on instalments",
      "paragraphs": [
        "Start from what the season already costs, so the cap is honest. [Deloitte put the whole-season household budget at $1,654, including travel and hosting](https://normalmoneymath.com/real-cost-of-christmas-2026/), while [Gallup put average planned gift spending at $1,011 per adult with a $500 median](https://www.mediapavilion.net/average-christmas-spending/). Our [Christmas money gifts guide](/blog/christmas-money-gifts-how-much-cash-fits-your-salary-2027) breaks down why those surveys differ. The point for the final five days is simpler: whatever you have already spent, the remainder needs a ceiling before the shops set one for you.",
        "Why ban instalments for the tail end? Because BNPL hides the total at exactly the moment you most need to see it. A $120 order shown as four payments of $30 does not feel like $120 leaving a December paycheck. Do that four times across four apps and January inherits $480 of due dates that no single checkout ever showed you. LendingTree found [42% of holiday borrowers are paying a highest interest rate of 20.00% or more](https://www.lendingtree.com/debt-consolidation/holiday-debt-survey/) somewhere in their stack — the cheap-looking plan and the expensive card often sit in the same household.",
        "Run your own net figure first with the [salary after tax calculator](/salary-after-tax), then check it against the [New York $100K guide](/guides/nyc-100k) if that is your city. The cap should be a share of money that actually lands, never of gross salary."
      ]
    },
    {
      "heading": "Step by step: set the cap in fifteen minutes",
      "paragraphs": [
        "Step 1: list what is genuinely left. Names without gifts, food still to buy, travel still to pay for, hosting costs. Write a realistic price beside each one, not a hopeful one. Anything already bought is gone from this list — the cap governs the next five days only, which is what makes it achievable.",
        "Step 2: total the list, then cut it to a number your January self can pay in cash. A useful yardstick: keep the final five days under about 5% of one month's net pay if December was not pre-saved. On $5,894 net that is roughly $295; our worked cap of $250 sits inside it. If your list totals $600, the job is cutting $350 of items, not finding a payment plan for them.",
        "Step 3: move the cap money where you can see it. A separate account, a labelled envelope, a notes-app running total — the method matters less than the visibility. Every purchase in the next five days subtracts from one visible number. When it reaches zero, spending stops, however good the deal looks.",
        "Step 4: close the BNPL door for the week. Remove saved BNPL options at checkout where you can, and treat any 'pay in 4' prompt as what it is: a loan application at the till. If a purchase only works split into instalments, it does not fit the cap, and the honest options are a smaller gift, a later gift, or no gift with a proper card instead.",
        "Step 5: protect January on 27 December. Check every balance — card and BNPL alike — while the numbers are fresh, set a fixed payoff amount above any minimum, and start the 2027 fund: $41.67 a month from January builds a $500 Christmas, $84.25 builds $1,011. Our [savings goal calculator](/tools/savings-goal-calculator) does the division for your target."
      ],
      "bullets": [
        "One list, real prices, five days only.",
        "Cap under about 5% of net pay if December was not pre-saved.",
        "Cap money visible and counted down with every purchase.",
        "No new BNPL plans this week — if it needs instalments, it does not fit.",
        "27 December: list every balance, fix the payoff, start Christmas 2027 monthly."
      ]
    },
    {
      "heading": "Worked example: $250 in cash versus $250 split four ways",
      "paragraphs": [
        "Here is the same final-week spending three ways, priced against the New York month. The cash version ends on Christmas Day. The split versions follow you into the new year."
      ],
      "table": {
        "headers": [
          "How the last $250 is paid",
          "What January sees",
          "Total cost",
          "Share of $5,894 net pay"
        ],
        "rows": [
          [
            "Cash inside the cap",
            "Nothing due",
            "$250",
            "4.2%, paid once"
          ],
          [
            "One BNPL plan, 4 payments",
            "About $62.50 still due after Christmas, on the plan's schedule",
            "$250 if every payment is on time; fees if one is late",
            "4.2%, but spread across due dates"
          ],
          [
            "Four BNPL plans of $250 each",
            "$1,000 of stacked due dates",
            "$1,000 before any late fees",
            "17.0% of a month's net pay"
          ],
          [
            "Average 2026 holiday debt",
            "$1,240 owed; 52% of borrowers need 3+ months",
            "$1,240 plus interest where the rate applies",
            "21.0% of a month's net pay"
          ]
        ]
      },
      "bullets": [
        "The trap is stacking, not splitting once. Four modest plans quietly equal a second rent payment.",
        "Late is common, not rare: 38% of BNPL users in NerdWallet's survey already expected to miss or underpay.",
        "Cash has one more advantage: it forces the cut. A cap you can see is a decision you have already made."
      ]
    },
    {
      "heading": "Who this works for, and the limits",
      "paragraphs": [
        "This works for anyone whose December was not fully pre-saved — which, given that 26% of Americans took on holiday debt this season, is a large share of households. It works especially well if you recognise the pattern of small top-up orders in the final week, because that is exactly the spending a visible cap interrupts. Pair it with our [ten-day no-debt spending cap](/budgeting/last-10-days-before-christmas-no-debt-spending-cap-2026) logic for the wider run-up and the [Christmas card debt payoff guide](/debt/christmas-card-debt-payoff-date-22-36-apr-2027) if a balance already exists.",
        "The limits, plainly. A cap cannot undo spending already done, and it should never cut essentials like heating, medication or getting to work — cut gifts and extras first. BNPL itself is not automatically bad: a single interest-free plan, paid on time, for a purchase that fits your budget, costs nothing extra. The danger is using it to make an unaffordable total feel affordable, five days before Christmas, across several apps at once. And if January's bills already exceed January's pay, that is a debt problem to price properly with the [credit card payoff calculator](/tools/credit-card-payoff-calculator), not a budgeting tip to stretch."
      ]
    },
    {
      "heading": "Frequently asked questions",
      "paragraphs": [
        "How much should the last five days cost? Keep it under about 5% of one month's net pay if December was not pre-saved. On $5,894 net pay that is roughly $295; a $250 cap is 4.2% of net pay and about 16% of the month's savings room.",
        "Is buy now, pay later interest-free? Often, if every payment is on time. The risk is stacking and lateness: 38% of BNPL users expected to miss or underpay, and 34% of 2026 holiday borrowers used BNPL as a debt source.",
        "How much holiday debt is normal in 2026? LendingTree found 26% of Americans took on holiday debt, averaging $1,240, and 52% of borrowers expect at least three months to clear it. Normal is not the same as harmless.",
        "What if I have already used BNPL this Christmas? List every plan and due date today, add them into one January total, and set that money aside from the next paycheck before any new spending. Then apply the cash cap to the remaining five days."
      ]
    }
  ],
  "callout": {
    "title": "The one-line version",
    "text": "Five days out, set one visible cash cap — $250 is 4.2% of a $100K New York month's net pay — and buy nothing on instalments. Average holiday debt is $1,240 and 52% of borrowers need three months or more; the cap is how January stays clean."
  },
  "related": [
    {
      "label": "Christmas Money Gifts: How Much Cash Fits Your Salary",
      "href": "/blog/christmas-money-gifts-how-much-cash-fits-your-salary-2027",
      "kind": "guide"
    },
    {
      "label": "Guide: Living on $100K in NYC",
      "href": "/guides/nyc-100k",
      "kind": "guide"
    },
    {
      "label": "Budget Calculator",
      "href": "/tools/budget-calculator",
      "kind": "calculator"
    },
    {
      "label": "Savings Goal Calculator",
      "href": "/tools/savings-goal-calculator",
      "kind": "calculator"
    }
  ]
}
];
