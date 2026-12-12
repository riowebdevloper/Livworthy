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
  }
];
