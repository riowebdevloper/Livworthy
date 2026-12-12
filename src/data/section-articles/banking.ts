import type { SectionArticle } from '../sections';

export const BANKING_ARTICLES: SectionArticle[] = [
  {
    "slug": "banking-and-currency-conversion-basics-2027",
    "title": "Banking Basics in 2027: Account Fees, Currency Conversion and Sending Money Home",
    "description": "Account types, fee traps, exchange-rate markup math, and what sending money home really costs. World Bank remittance data, a worked conversion example, and the salary angle for people paid across borders.",
    "excerpt": "A transfer can look free and still cost you 5%. The fee is only one line. The exchange rate is usually where the real money goes.",
    "date": "2026-12-12",
    "category": "Banking",
    "readingMinutes": 7,
    "heroStats": [
      {
        "label": "Sending $200 home, global average",
        "value": "6.36% in Q3 2025",
        "note": "World Bank Remittance Prices Worldwide, Issue 54"
      },
      {
        "label": "Sending $200 through banks",
        "value": "14.99% on average",
        "note": "Q3 2025, World Bank; digital services averaged 4.59%"
      },
      {
        "label": "Dubai salary example",
        "value": "AED 25,000 a month net",
        "note": "AED 300,000 a year, verified 2026, 0% salary tax"
      }
    ],
    "sections": [
      {
        "heading": "Why banking basics matter more when you move",
        "paragraphs": [
          "Abroad, banking suddenly decides how much of your salary you keep. You may be paid in one currency, pay rent in another, and send money home in a third. Together, month after month, they can quietly eat a noticeable share of your income.",
          "This guide explains the mechanics, not which brand to pick, because offers change often. We will show you how to read an offer and do the math yourself. That skill stays useful whichever provider you choose. Start from our [banking section](/banking), and keep the [salary after tax calculator](/salary-after-tax) nearby, because net pay is where this story begins."
        ]
      },
      {
        "heading": "The account types you will actually meet",
        "paragraphs": [
          "A current account, also called a checking account, is your everyday account. Salary lands there, rent and bills leave from there, and a debit card spends from it. A savings account is for money you are setting aside; it may pay interest, and it may limit how often you can withdraw without a penalty or a lower rate. Keeping those jobs separate stops you spending the emergency fund by accident.",
          "A multi-currency account lets you hold balances in more than one currency inside one account, and sometimes receive money with local account details in another country. That helps if you are paid from abroad, because you can choose when to convert. It is not automatically cheaper, though. You still need to check the conversion rate, any monthly plan fee, withdrawal limits and whether your money is held by a licensed bank or an e-money institution, because deposit protection rules differ by country and provider type.",
          "You may also meet a basic or starter account designed for newcomers, students or people with limited credit history. These can be a practical first step, but check what is missing, and ask how you close the account from abroad. If a move is on the cards, our [travel section](/travel) and [jobs section](/jobs) cover the planning around the money side."
        ]
      },
      {
        "heading": "Fee traps: the small lines that add up",
        "paragraphs": [
          "Monthly account fees are the easiest cost to see, and often not the biggest. The traps are the conditional ones. An account advertised as free may charge if your balance drops below a threshold, if your salary is not paid into it, or after an introductory period ends. Replacement cards, cash deposits and bounced payments can all carry charges that never appear in the headline.",
          "Card spending abroad is another quiet leak. Many cards add a foreign transaction percentage on top of the exchange rate, and some ATMs add their own withdrawal fee on top of your bank's fee. Then there is dynamic currency conversion, the machine's offer to pay in your home currency, usually at a marked-up rate. Paying in local currency is generally the cleaner comparison, but check your card terms first.",
          "Overdrafts deserve a plain warning. An arranged overdraft is borrowing, with interest. An unarranged overdraft, where a payment goes out beyond your balance, can trigger fees and interest together. A small buffer in the current account is often worth more than a slightly better savings rate."
        ],
        "bullets": [
          "Ask what makes a free account stop being free: minimum balance, salary deposit, or an introductory period ending.",
          "Check foreign transaction percentages and out-of-network ATM fees before you travel or move.",
          "Decline dynamic currency conversion at ATMs and tills unless you have compared the rate and it genuinely wins.",
          "Read the overdraft terms, both arranged and unarranged, before you need them.",
          "Confirm how the account can be closed from abroad, and what happens to any remaining balance."
        ]
      },
      {
        "heading": "Exchange-rate markup: a worked example",
        "paragraphs": [
          "Here is the part most people never see. Every currency pair has a mid-market rate, roughly the rate banks use between themselves. Providers often give you a worse rate and keep the difference. That markup is a cost even when the fee is advertised as zero.",
          "Take a simple example, with made-up round numbers so the math is easy to follow. This is an example, not a live rate. Suppose the mid-market rate is 1 US dollar to 80 units of the currency you are sending to. You convert $1,000. At the mid-market rate, that would be 80,000 units. Now suppose your provider offers 76.8 units per dollar instead. Your $1,000 becomes 76,800 units. The missing 3,200 units are a 4% markup, worth about $40 at the mid-market rate. If the provider also charges a $10 fee on top, your total cost is about $50 on $1,000, or 5%, even if the advert only mentioned the $10.",
          "So compare transfers the same way every time. Ask two questions. How much do I pay in total, including every fee? And how much arrives, in the destination currency, after conversion? The second number is the one your family can spend. A zero-fee offer with a poor rate can easily lose to a small-fee offer with a rate close to mid-market. Our [compare tool](/compare) uses the same spirit for cities: judge the final number, not the headline."
        ]
      },
      {
        "heading": "Sending money home: what the data says",
        "paragraphs": [
          "This is not a small or rare cost. The [World Bank's Remittance Prices Worldwide report, Issue 54](https://remittanceprices.worldbank.org/sites/default/files/2026-04/RPW_main_report_and_annex_Q325.pdf), found that the global average cost of sending remittances was 6.36% in Q3 2025, down from 6.49% in Q1 2025. On the standard $200 transfer the World Bank tracks, 6.36% is about $12.72 taken in fees and exchange-rate margin combined. That is still more than double the 3% global target the report measures progress against.",
          "The channel matters a lot. In that same Q3 2025 data, banks remained the most expensive type of provider, averaging 14.99%. Digital remittances averaged 4.59%, and digital-only money transfer operators averaged 3.54%. On $200, the difference between 14.99% and 4.59% is roughly $20.80 kept or lost on a single transfer. Send money monthly and that gap becomes real money over a year. You can explore current corridors on the [World Bank Remittance Prices Worldwide site](https://remittanceprices.worldbank.org/).",
          "A few habits help. Compare the amount received, not the fee, and check whether sending more, less often, lowers the percentage cost. Watch weekend rates, which some providers widen, and keep transfer records in case a bank asks about source of funds. If you are comparing life in two places at once, our [cost of living comparison](/cost-of-living) puts rent and everyday costs next to these transfer costs."
        ]
      },
      {
        "heading": "Getting paid across borders: the salary angle",
        "paragraphs": [
          "Now connect this to a paycheck. In our verified 2026 figures, a Dubai salary of AED 300,000 a year means AED 25,000 a month net, because the UAE charges 0% personal income tax on salary. A London salary of £75,000 a year means £4,505 a month net in 2026 after income tax and National Insurance. Those net figures are the starting point. What you keep after converting and sending part of it home depends on the banking choices above. See the [London £75K guide](/guides/london-75k) and [Berlin €80K guide](/guides/berlin-80k) for how net pay is built up in each place.",
          "If your employer can pay into an account in the currency you mostly spend, you avoid a conversion on every payday. If you are paid in one currency and your rent is in another, you are exposed to exchange-rate moves on your biggest bill, so a buffer matters more. Freelancers should check who bears incoming transfer fees and whether an intermediary bank can deduct charges. Being paid across borders can create tax obligations in more than one country; that deserves a qualified adviser, not a blog post.",
          "The order is simple. First, know your net pay. Second, hold it in the currency you spend, where that is practical. Third, convert deliberately, comparing the amount received. Fourth, send money home through the cheapest safe channel you have verified, not the most familiar one. Do those four things and banking becomes plumbing, not a leak. For the wider move, read our [education guide](/education) if study is part of the plan, and the [salary versus city guide](/salary-vs-city) before you choose where the salary should be earned."
        ]
      }
    ],
    "callout": {
      "title": "Compare what arrives, not what the fee says",
      "text": "In Q3 2025 the World Bank put the global average cost of sending money home at 6.36%, with banks averaging 14.99% and digital services 4.59%. A zero-fee transfer with a 4% exchange-rate markup still costs about $40 on $1,000 in our worked example. The amount received is the only fair comparison."
    },
    "related": [
      {
        "label": "Salary after tax calculator",
        "href": "/salary-after-tax",
        "kind": "calculator"
      },
      {
        "label": "London £75K guide",
        "href": "/guides/london-75k",
        "kind": "guide"
      },
      {
        "label": "Toronto CA$100K guide",
        "href": "/guides/toronto-100k",
        "kind": "guide"
      },
      {
        "label": "Cost of living comparison",
        "href": "/cost-of-living",
        "kind": "calculator"
      }
    ]
  },
  {
    "callout": {
      "text": "The CFPB's own example builds a foreign transaction fee from a 1% network charge plus a 2% issuer charge, totaling 3%. At 3%, spending $3,000 abroad costs $90 in fees, and $2,000 a month for a year costs $720. Pay in local currency on a no-fee card and that money stays in your salary.",
      "title": "Three percent is not small"
    },
    "category": "Banking",
    "date": "2026-12-12",
    "description": "A 3% foreign transaction fee takes $90 from every $3,000 you spend abroad, and a marked-up conversion can take more. Here is where the money leaks in 2027 and how to keep more of your salary.",
    "excerpt": "Nobody abroad sends you a bill called hidden fees. The money just leaves, a few percent at a time, inside exchange rates and small charges you barely notice.",
    "heroStats": [
      {
        "label": "Foreign transaction fee example",
        "note": "CFPB example: 1% network charge plus 2% issuer charge",
        "value": "3% = $90 on $3,000 spent"
      },
      {
        "label": "Living abroad on a foreign card",
        "note": "Illustrative: 3% on $2,000 a month of card spending for 12 months",
        "value": "$720 a year in fees"
      },
      {
        "label": "Berlin rent, dated benchmark",
        "note": "Site snapshot 1 USD = 0.92 EUR, dated benchmark, not a live rate",
        "value": "€854 is about $928"
      }
    ],
    "readingMinutes": 11,
    "related": [
      {
        "href": "/tools/currency-converter",
        "kind": "calculator",
        "label": "Currency converter"
      },
      {
        "href": "/salary-after-tax",
        "kind": "calculator",
        "label": "Salary after tax calculator"
      },
      {
        "href": "/cost-of-living",
        "kind": "calculator",
        "label": "Cost of living comparison"
      },
      {
        "href": "/guides/dubai-300k",
        "kind": "guide",
        "label": "Dubai AED 300K guide"
      },
      {
        "href": "/guides/london-75k",
        "kind": "guide",
        "label": "London £75K guide"
      },
      {
        "href": "/banking",
        "kind": "guide",
        "label": "Banking section"
      }
    ],
    "sections": [
      {
        "heading": "The leak is a percentage, so it grows with your salary",
        "paragraphs": [
          "Most people budget for the visible costs of living or traveling abroad: rent, flights, food, insurance. The invisible cost is the percentage skimmed off every payment you make in another currency. It never arrives as one big bill. It hides inside a slightly worse exchange rate here, a small ATM charge there, a percentage added to card purchases everywhere. Because it is a percentage, it scales with your spending. The better your salary and the more comfortably you live, the more it takes.",
          "Put a number on it. A foreign transaction fee of 3% sounds trivial until you run it against real spending. On $1,000 of purchases abroad it is $30. On $3,000 it is $90. If you live abroad and put the equivalent of $2,000 a month on a card that charges 3%, that is $60 a month and $720 a year, paid for nothing except using the wrong card in the wrong currency. That $720 is real money: in our verified Berlin example, rent is €854 a month, so a year of card fees comes close to a month of rent. Start from our [banking section](/banking), and keep your net pay in view with the [salary after tax calculator](/salary-after-tax), because fees are best judged as a share of what you actually take home.",
          "This guide walks through the four places the money leaks in 2027: foreign transaction fees on cards, conversion markups when a terminal offers your home currency, ATM charges that stack two or three deep, and the quieter account and transfer fees around them. None of this requires switching to a specific brand. It requires reading your own card terms and doing simple percentage math before you travel or move."
        ]
      },
      {
        "bullets": [
          "CFPB example structure: 1% network charge plus 2% issuer charge equals a 3% foreign transaction fee.",
          "Illustrative math at 3%: $30 on $1,000 spent, $90 on $3,000, $720 on $2,000 a month for a year.",
          "The fee can trigger on foreign-currency purchases, spending abroad in your home currency, and foreign online merchants.",
          "Check credit and debit cards separately in their own fee tables; no-fee cards exist."
        ],
        "heading": "Foreign transaction fees: the 3% you can simply avoid",
        "paragraphs": [
          "A foreign transaction fee is charged when you buy in a foreign currency, buy from a foreign merchant, or spend outside your home country, and it can apply even to online purchases from home. The [Consumer Financial Protection Bureau's Regulation Z commentary](https://www.consumerfinance.gov/rules-policy/regulations/1026/4/) explains how the total is built, with a clear example: a card network may impose a 1% charge and the card-issuing bank may add 2%, for a total foreign transaction fee of 3%. The same commentary confirms the fee can apply to purchases in US dollars made outside the US and to purchases from a foreign merchant's website, so the trigger is broader than most people expect.",
          "That 3% figure is an example in the regulation, not a universal rate, and your card may charge less, more, or nothing. Cards with no foreign transaction fee exist, and issuers sometimes absorb the network charge themselves. The only way to know is to read the fee table in your own card agreement, the same document the CFPB collects in its credit card agreement database. Check debit cards separately, because a debit card used abroad can carry its own foreign transaction percentage on top of ATM charges, which we will get to next.",
          "Here is the salary angle. Suppose you earn the equivalent of $5,894 a month net, our verified New York figure on a $100,000 salary, and you spend a month working from London or Berlin on your home card. If $3,000 of that month goes through the card at a 3% fee, you lose $90, about 1.5% of a month's take-home pay, for one month of convenience. Do that every month of a year abroad and the fee alone eats roughly a fifth of one month's net pay. Avoiding it is not clever finance. It is just refusing a charge for nothing. Our [currency converter](/tools/currency-converter) helps you sanity-check what a purchase should cost before the fee is added."
        ]
      },
      {
        "heading": "Conversion markups and the pay in your home currency trap",
        "paragraphs": [
          "The second leak is bigger because it wears a friendly face. At a shop till, hotel desk or ATM abroad, the terminal offers to charge you in your home currency so you can see exactly what you will pay. That service is called dynamic currency conversion. The comfort is real, and so is the markup: the merchant's or ATM operator's provider sets the exchange rate, and that rate is typically worse than the rate your own card network would give you. You are paying for certainty with a percentage you are rarely shown in plain language.",
          "Europe at least forces the number into the open. Under [Regulation (EU) 2019/518](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0518), currency conversion charges for card payments in the EU must be expressed as a percentage markup over the latest euro foreign exchange reference rates issued by the European Central Bank, and that markup must be disclosed before the payment starts. The regulation does not cap the markup, so a high one is allowed if it is disclosed. But it gives you a yardstick: if a terminal in Berlin or elsewhere in the EU shows a markup of several percent, you can compare it directly with your card's foreign transaction fee, including zero, and choose the cheaper route, which is usually paying in the local currency.",
          "Run the illustrative math on a real bill. Berlin rent in our verified basket is €854 a month. Using our site's dated currency snapshot of 1 US dollar to 0.92 euros, a benchmark for planning and not a live rate, that rent is about $928. A 3% conversion markup on $928 adds about $28. A 5% markup adds about $46. Those percentages are illustrative examples, not measured averages, but they show the scale: one marked-up rent payment can cost more than a month of careful fee avoidance elsewhere. The same logic applies to a London rent of £1,774 a month, which at our dated snapshot of 1 dollar to 0.79 pounds is about $2,246, where a 3% markup is roughly $67. Pay in local currency, let a no-fee card convert, and keep the difference. The [Berlin €80K guide](/guides/berlin-80k) and [London £75K guide](/guides/london-75k) show what those rents look like inside a full monthly budget."
        ]
      },
      {
        "heading": "ATM fees abroad: small charges, stacked three deep",
        "paragraphs": [
          "Cash abroad has its own stack of charges. Your bank may charge a fee for using an out-of-network or foreign ATM. The ATM owner may add its own surcharge. And if your debit card carries a foreign transaction percentage, that applies to the withdrawal as well. Each charge looks small alone. Together, on a small withdrawal, they can be brutal in percentage terms.",
          "Here is an illustrative example with round numbers, labelled as such because actual fees vary by bank and country. Suppose a withdrawal costs you $5 from your own bank and $5 from the ATM owner, $10 in flat fees. Take out the equivalent of $200 and those fees alone are 5% of your cash, before any percentage charge or conversion markup. Take out $500 instead and the same $10 is 2%. Withdraw eight times in a month at $10 a time and you have paid $80 for access to your own money. The lesson is mechanical: flat fees punish small, frequent withdrawals, so fewer, larger withdrawals from bank ATMs usually cost less, balanced against the safety of not carrying too much cash.",
          "One more warning that matters. Withdrawing cash on a credit card is normally a cash advance, not a purchase. That usually means a cash advance fee, a possible foreign transaction fee on top, and interest from day one with no grace period. It is one of the most expensive ways to get cash abroad and should be a last resort. Use a debit card for cash, a no-foreign-transaction-fee credit card for purchases, and decline the ATM's offer to convert into your home currency, for the markup reasons above. If you are comparing where to live while you do all this, our [cost of living comparison](/cost-of-living) and [compare tool](/compare) keep rent and everyday costs in the same frame as these banking leaks."
        ]
      },
      {
        "heading": "The quieter fees: accounts, transfers and keeping salary whole",
        "paragraphs": [
          "Beyond cards and ATMs, everyday banking abroad has its own small print. An account advertised as free may charge a monthly fee if your balance drops below a threshold or your salary is not paid into it. Receiving money from abroad can trigger an incoming transfer fee, and an intermediary bank can deduct a charge in the middle, so the amount that arrives is less than the amount sent. Multi-currency accounts can help you hold and convert deliberately, but they may carry plan fees, weekend conversion markups or withdrawal limits, so the comparison is always total cost, not the headline.",
          "The salary version of this problem is the one that costs the most over a year. Imagine you are paid in one currency and your rent is in another, so every month you convert a large sum to cover housing. A conversion markup of even 2% on a rent-sized transfer repeats twelve times a year. In Dubai, our verified example is AED 25,000 a month net on an AED 300,000 salary, with rent of AED 7,292 and about AED 9,108 a month of savings room. If a chunk of that savings room is converted and sent home each month at a marked-up rate, the markup quietly taxes the very surplus that made the move worthwhile. See the [Dubai AED 300K guide](/guides/dubai-300k) for the full basket, and judge any transfer by the amount that arrives, not the fee that is advertised.",
          "A few habits cover most of it. Get paid into an account in the currency you mostly spend, where that is practical. Convert deliberately, comparing the amount received across providers, and avoid converting on weekends if your provider widens its rates then. Keep a small buffer in the spending account so a delayed transfer does not trigger overdraft fees. And re-read your card and account terms once a year, because fee tables change and a card that was free to use abroad may not stay that way. Terms like markup, mid-market rate and dynamic currency conversion are explained in plain language in our [glossary](/glossary)."
        ]
      },
      {
        "bullets": [
          "Carry a no-foreign-transaction-fee credit card for purchases; verify it in the fee table.",
          "Use a debit card for cash, withdraw larger amounts less often, and never treat a credit card cash advance as normal cash.",
          "Always pay and withdraw in the local currency; decline dynamic currency conversion.",
          "Compare every conversion and transfer by the amount received, not the advertised fee."
        ],
        "heading": "A simple 2027 setup that keeps more of your salary",
        "paragraphs": [
          "You do not need a complicated system. You need four decisions made before you travel or move, while you are calm and the terms are in front of you. First, carry at least one credit card with no foreign transaction fee for purchases, and confirm that in the fee table, not the marketing. Second, carry a debit card whose foreign ATM terms you have actually read, and withdraw larger amounts less often from bank ATMs. Third, always choose to pay and withdraw in the local currency, declining dynamic currency conversion, and in the EU use the disclosed percentage markup over the ECB reference rate to check how bad the offer is. Fourth, if you live abroad or send money home regularly, compare conversions by the amount received and convert on your schedule, not the terminal's.",
          "Then measure it against your salary, the way this guide has throughout. On $2,000 a month of spending abroad, the difference between a 3% fee and no fee is $60 a month and $720 a year. Add avoided conversion markups and smarter ATM use, and a typical year abroad can easily keep several hundred dollars that would otherwise have leaked away in percentages. Against take-home pay of $5,894 a month in our New York example, or savings room of about £1,461 a month in London on a £75,000 salary with £4,505 net and £1,774 rent, that is not rounding error. It is a noticeable share of what you worked for.",
          "None of this asks you to chase the perfect provider or watch exchange rates daily. Rates move, offers change, and the dated snapshot used in this guide, 1 dollar to 0.79 pounds, 0.92 euros, 3.6725 dirhams, 1.36 Canadian dollars and 1.52 Australian dollars, is a planning benchmark, not a live quote. The durable skill is simpler: know your percentages, pay in local currency, and compare what arrives. Do that in 2027 and your salary stays yours, wherever you spend it. If debt is part of your picture too, our [debt section](/debt) and [debt payoff calculator](/tools/debt-payoff-calculator) help you aim the money you save at the balance that costs you most."
        ]
      }
    ],
    "slug": "hidden-bank-card-fees-abroad-2027",
    "title": "Hidden Bank and Card Fees Abroad in 2027: ATM Charges, Foreign Transaction Fees and Conversion Markups"
  }
];
