import type { SectionArticle } from '../sections';

// LivWorthy /jobs starter guides. BLS figures: 2025 median pay (OEWS May 2025), 2025-35 projections (USDL-26-1422, 27 Aug 2026).
export const JOBS_ARTICLES: SectionArticle[] = [
  {
    "slug": "ai-safe-jobs-ai-cannot-cover-2027",
    "title": "AI-Safe Jobs AI Can't Cover in 2027: Hands-On Roles Ranked by Pay After Rent",
    "description": "Hands-on jobs AI cannot easily cover in 2027, ranked with BLS 2025 median pay and 2025-35 growth, then tested against tax and rent in New York City and Austin.",
    "excerpt": "Software can draft, sort and summarize. It still cannot rewire a panel, lift a patient, or fix a burst pipe under a sink. Here is what those hands-on roles pay, how fast BLS expects them to grow, and what rent does to the paycheck.",
    "date": "2026-12-12",
    "category": "AI-safe jobs",
    "readingMinutes": 7,
    "heroStats": [
      {
        "label": "Registered nurses, 2025 median pay",
        "value": "$97,550",
        "note": "BLS Occupational Outlook Handbook, 2025 median pay; 6% projected growth, 2025-35"
      },
      {
        "label": "Wind turbine technicians, growth",
        "value": "29.5%",
        "note": "BLS projected growth, 2025-35; 2025 median pay $64,120"
      },
      {
        "label": "NYC $100K take-home",
        "value": "$5,894/mo",
        "note": "LivWorthy benchmark, 29.3% deductions; rent benchmark $2,729/mo"
      },
      {
        "label": "Rent share of median take-home",
        "value": "Austin ~30% vs NYC 57%",
        "note": "LivWorthy Rent Index, median salaries in both cities"
      }
    ],
    "sections": [
      {
        "heading": "What AI-safe really means, and what it does not",
        "paragraphs": [
          "Okay so, let us be clear first. No job is completely safe from change, and nobody honest can promise you guaranteed employment in 2027 or any other year. When people say AI-safe, what they usually mean is narrower than that. The core of the work happens in the physical world, in a place that is different every time, with a person or a system right in front of you.",
          "Think about it like this. Software is very good when the task is digital, repeatable and easy to check. It is much weaker when the task means climbing, lifting, listening, noticing a smell, feeling whether something is loose, or calming down a worried patient while you work. Scheduling and paperwork around these roles will keep changing, but the hands-on center is hard to cover.",
          "BLS itself now puts a label on part of this question. Alongside its 2025-35 projections, BLS introduced [AI exposure categories](https://www.bls.gov/emp/publications/ai-exposure-categories.htm) (BLS also calls this Super Intelligence, or SI, exposure): four relative categories, low, moderate, high and very high, combining theoretical exposure with observed use mapped to occupational tasks. BLS is explicit that exposure does not imply job loss, and that a low category does not mean an occupation is safe from future technological change, so we use the categories as context, not as a verdict. So this guide does two things. First, it ranks five hands-on roles by the pay figure we can actually verify: median annual pay for 2025 from the U.S. Bureau of Labor Statistics, with projected growth for 2025-35. Second, it runs the LivWorthy equation on top: pay after tax, minus rent. Because a strong salary in a city where rent eats most of it can leave you with less than a smaller salary somewhere cheaper. You can test your own offer the same way with our [salary after tax calculator](/salary-after-tax) and the [salary needed calculator](/salary-needed)."
        ]
      },
      {
        "heading": "The ranking: 2025 median pay, 2025-35 growth",
        "paragraphs": [
          "All five pay figures below are 2025 median pay from the BLS Occupational Outlook Handbook, and all five growth figures are BLS projections for 2025-35. Median means half of workers in the occupation earned more and half earned less in 2025, so it is not a starting salary and it is not what any one employer will offer you in 2027. For context, BLS put the 2025 median across all occupations at $50,980, so every role here sits above that middle line.",
          "Registered nurses come first on pay by a clear margin. The [BLS profile for registered nurses](https://www.bls.gov/ooh/healthcare/registered-nurses.htm) lists 2025 median pay of $97,550 and projected growth of 6% from 2025 to 2035, with about 180,800 openings a year on average over that period. The occupation is very large, so even that modest rate means many openings. The work itself is bedside assessment, medication, monitoring, coordination and advocacy, usually under a state license. AI can help with documentation and triage support. It cannot be the licensed person in the room.",
          "Physical therapist assistants are second on pay and much faster on growth. BLS lists [physical therapist assistants](https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm) at $68,380 in 2025 median pay, with 23.0% projected growth from 2025 to 2035. That is the assistants figure specifically; BLS reports aides separately at much lower pay. They work under a physical therapist, guiding patients through exercises, watching how a body actually moves, and adjusting the session when pain or balance says stop. That watch-and-adjust loop, with a real person in front of you, is exactly the part software struggles to cover.",
          "Then come three trades clustered close together on pay, in a slightly different order than the previous BLS vintage. [Wind turbine service technicians](https://www.bls.gov/ooh/installation-maintenance-and-repair/wind-turbine-technicians.htm) had 2025 median pay of $64,120 and 29.5% projected growth for 2025-35, the fastest rate in this group, though from a much smaller base. [Plumbers, pipefitters and steamfitters](https://www.bls.gov/ooh/construction-and-extraction/plumbers-pipefitters-and-steamfitters.htm) had 2025 median pay of $63,800 and 7% projected growth for 2025-35. [Electricians](https://www.bls.gov/ooh/construction-and-extraction/electricians.htm) had 2025 median pay of $63,190 and 9% projected growth for 2025-35."
        ],
        "bullets": [
          "Registered nurses: $97,550 median pay in 2025; 6% projected growth, 2025-35 (BLS).",
          "Physical therapist assistants: $68,380 median pay in 2025; 23.0% projected growth, 2025-35 (BLS).",
          "Wind turbine service technicians: $64,120 median pay in 2025; 29.5% projected growth, 2025-35 (BLS).",
          "Plumbers, pipefitters and steamfitters: $63,800 median pay in 2025; 7% projected growth, 2025-35 (BLS).",
          "Electricians: $63,190 median pay in 2025; 9% projected growth, 2025-35 (BLS)."
        ]
      },
      {
        "heading": "Why growth rate alone can mislead you",
        "paragraphs": [
          "See, this is where a lot of job lists go wrong. A 29.5% growth rate sounds like the whole story, but wind turbine work starts from a small number of jobs, and the work is tied to where turbines actually are. That often means travel, height, weather and rural sites. If you love that life, the growth signal is genuinely strong. If you need to stay in one city, the national percentage does not help you much.",
          "Registered nursing is almost the opposite case. Six percent growth from 2025 to 2035 sounds modest beside 29.5%, but BLS still expects about 180,800 openings a year on average in that window, because people retire, change roles and leave the workforce. Openings and growth are not the same thing, and for someone choosing a career in 2027, openings where you actually live matter at least as much as the headline percentage.",
          "Electricians sit in a useful middle. Nine percent projected growth for 2025-35 is well above the 3.5% all-occupation pace BLS projected for the same period in its [2025-35 Employment Projections release](https://www.bls.gov/news.release/ecopro.nr0.htm), and the work is spread across homes, hospitals, factories and construction sites in almost every city. Plumbers grow a little more slowly at 7% for 2025-35, still above that all-occupation pace, and pipes leak in every economy, with much of the demand being repair work that cannot wait and cannot be done from another country."
        ]
      },
      {
        "heading": "Now the part most rankings skip: tax, then rent",
        "paragraphs": [
          "Here is where LivWorthy looks at it differently. Gross pay is the number on the offer letter. It is not the number you live on. Take our New York City benchmark: a $100,000 salary in NYC works out to $5,894 a month net, after 29.3% in deductions, and the rent benchmark we use alongside it is $2,729 a month. Subtract one from the other and $3,165 a month is left before food, transport, bills and everything else. Rent alone takes about 45% of that take-home pay. Our full walkthrough is in [the NYC $100K guide](/guides/nyc-100k), and you can compare cities on the [cost of living pages](/cost-of-living).",
          "Now compare that with the median picture. In the [LivWorthy Rent Index](/reports/salary-to-rent-index), rent takes about 30% of median take-home pay in [Austin](/cities/austin), against 57% of median take-home pay in [New York City](/cities/nyc). Read that again, because it changes the ranking. The same hands-on worker, earning a median-level paycheck, keeps a very different share of it depending on the city. In Austin the median rent burden leaves room to save. In New York City, at the median, rent takes well over half of take-home pay before anything else is paid.",
          "That is why we say pay after rent, not just pay. A registered nurse near the $97,550 median from 2025 has more cushion against a $2,729 rent than a trade worker near $63,190 to $64,120, simply because the starting number is higher. But move that same trade worker to a city where rent takes about 30% of median take-home instead of 57%, and the monthly math can flip in their favor. Before you accept an offer in a new city, run it through [job offers](/job-offers) and read [how much of your salary should go to rent](/blog/how-much-of-your-salary-should-go-to-rent)."
        ]
      },
      {
        "heading": "Entry routes, honestly stated",
        "paragraphs": [
          "The five roles also ask very different things of you before the first paycheck, and that belongs in any honest ranking. Registered nursing and physical therapist assistant work run through accredited programs and state licensing. Electrician and plumber routes usually run through apprenticeships and state or local licensing, which means earning while you train in many cases, but also years before you reach the median. Wind turbine work typically asks for technical training plus comfort with heights and travel.",
          "The right question is which training path you can actually finish, where you can actually live, with rent you can carry while you train. A lower-paid role you complete beats a higher-paid role you drop out of. If you are weighing a move for training or work, the [compare tool](/compare) and our [jobs section](/jobs) are built for exactly that side-by-side check.",
          "One more honest note. BLS projections for 2025-35 are projections, not promises. They were built from 2025 as the base year, and the economy, policy and technology will all move before 2035. Use them as a demand signal, not a guarantee. The same goes for 2025 median pay: it tells you where the middle of the occupation stood in 2025, not what a specific hospital, contractor or wind farm will offer you in 2027."
        ]
      },
      {
        "heading": "So which one leaves you ahead?",
        "paragraphs": [
          "If you rank purely by 2025 median pay, registered nurses lead, physical therapist assistants follow, and the three trades sit close together just above $63,000, with wind turbine technicians now ahead of plumbers and electricians. If you rank by projected growth for 2025-35, wind turbine technicians lead, then physical therapist assistants, then electricians, plumbers and registered nurses. If you rank by what is left after rent, the city can matter as much as the occupation, as the Austin and New York City median rent shares show.",
          "Our practical take: pick the hands-on work you can picture yourself doing on a tired Tuesday, not just on a good day. Then check the local openings, the training cost and the rent share in the city where you would actually do it. That order, work first and city math second, is how an AI-safe job becomes a life that also adds up."
        ]
      }
    ],
    "callout": {
      "title": "Run your own equation before you move",
      "text": "Take the offer, convert it to monthly take-home with the salary after tax calculator, subtract realistic rent for that city, and only then compare roles. A $63,190 median in a 30%-of-median-take-home rent city can leave more breathing room than a higher salary where rent takes 57% of median take-home."
    },
    "related": [
      {
        "label": "Salary after tax calculator",
        "href": "/salary-after-tax",
        "kind": "calculator"
      },
      {
        "label": "LivWorthy Rent Index",
        "href": "/reports/salary-to-rent-index",
        "kind": "report"
      },
      {
        "label": "NYC $100K guide",
        "href": "/guides/nyc-100k",
        "kind": "guide"
      },
      {
        "label": "How much of your salary should go to rent",
        "href": "/blog/how-much-of-your-salary-should-go-to-rent",
        "kind": "guide"
      }
    ]
  },
  {
    "slug": "fastest-growing-jobs-2027-pay-and-rent",
    "title": "Fastest-Growing Jobs for 2027: Pay, Openings and Where Rent Leaves You Ahead",
    "description": "BLS fastest-growing occupations with 2025 median pay and 2025-35 growth, plus verified take-home and rent benchmarks for Toronto, Berlin and Sydney.",
    "excerpt": "Nurse practitioners now lead the BLS growth list, followed by solar photovoltaic installers and data scientists. But growth is only half the story. Here is what they pay, and what rent in Toronto, Berlin and Sydney does to a strong paycheck.",
    "date": "2026-12-12",
    "category": "Fastest-growing jobs",
    "readingMinutes": 7,
    "heroStats": [
      {
        "label": "Nurse practitioners, growth",
        "value": "41.0%",
        "note": "BLS projected growth, 2025-35; 2025 median pay $132,300"
      },
      {
        "label": "Data scientists, growth",
        "value": "34.6%",
        "note": "BLS projected growth, 2025-35; 2025 median pay $120,230"
      },
      {
        "label": "Berlin €80K after rent",
        "value": "€3,150/mo left",
        "note": "€4,004/mo net (39.9% deductions) minus €854 warm rent, 50m², Q3 2026 asking-based"
      },
      {
        "label": "Toronto CA$100K after rent",
        "value": "CA$3,802/mo left",
        "note": "CA$6,184/mo net (25.8% deductions) minus CA$2,382 rent, TRREB Q3 2026"
      }
    ],
    "sections": [
      {
        "heading": "Fastest-growing does not always mean most openings",
        "paragraphs": [
          "If you are choosing where to aim in 2027, the Bureau of Labor Statistics fastest-growing list is a good place to start, as long as you read it properly. Every growth figure in this guide is a BLS projection for 2025-35, and every pay figure is 2025 median pay from the BLS Occupational Outlook Handbook. Those are the labels BLS itself uses, so we keep them on every number. A projection is a demand signal, not a promise of a job, and a median is the middle of an occupation in 2025, not a starting offer.",
          "The other thing to keep in your head is size. A small occupation can grow very fast in percentage terms and still add fewer jobs than a huge occupation growing slowly. That is why we give you both where BLS provides it: the growth rate for 2025-35 and the number of jobs that growth represents. Then, because this is LivWorthy, we do the part most career lists skip. We take a strong paycheck, subtract tax, subtract rent in three real cities, and look at what is actually left. You can run the same check on any offer with our [salary after tax calculator](/salary-after-tax) and [salary needed calculator](/salary-needed)."
        ]
      },
      {
        "heading": "The top of the BLS list, with pay attached",
        "paragraphs": [
          "At the very top of the [BLS fastest-growing occupations list](https://www.bls.gov/ooh/fastest-growing.htm) for 2025-35 is a healthcare role, not a clean-energy trade. [Nurse practitioners](https://www.bls.gov/ooh/healthcare/nurse-anesthetists-nurse-midwives-and-nurse-practitioners.htm) are projected to grow 41.0% from 2025 to 2035, adding about 137,800 jobs over that period, with 2025 median pay of $132,300. In its [2025-35 Employment Projections release](https://www.bls.gov/news.release/ecopro.nr0.htm), BLS calls nurse practitioners the fastest-growing of all detailed occupations. That is a rare combination: the fastest growth rate, six-figure median pay in 2025, and a job count large enough to matter in many cities. The catch is the entry route, which runs through nursing qualifications, graduate study and licensing. It is a long road, and the median reflects experienced, credentialed workers, not new graduates.",
          "Second and third on the BLS list could hardly be more different. [Solar photovoltaic installers](https://Www.Bls.Gov/Ooh/Construction-And-Extraction/Solar-Photovoltaic-Installers.Htm) are projected to grow 36.5% from 2025 to 2035, adding about 11,300 jobs, with 2025 median pay of $53,140. [Data scientists](https://www.bls.gov/ooh/math/data-scientists.htm) follow at 34.6% projected growth for 2025-35, adding about 95,400 jobs, with 2025 median pay of $120,230. Solar work is hands-on and place-based and starts from a small base, so the percentage is large while the total job count stays modest. Data science adds far more jobs and paid more than double the solar median in 2025, but expects a degree-level technical background and constant relearning as tools change.",
          "Fourth is the other clean-energy trade. Wind turbine service technicians are projected to grow 29.5% from 2025 to 2035, adding about 3,500 jobs, with 2025 median pay of $64,120, according to the [BLS fastest-growing occupations list](https://www.bls.gov/ooh/fastest-growing.htm). Together, solar installers and wind turbine technicians add about 14,800 jobs, fewer than 15,000 combined, which is exactly why the percentage alone can mislead. We covered the wind turbine role in our [jobs section](/jobs) guide to AI-safe work, and the same caution applies here: growth is real, but location decides whether it helps you. Physical therapist assistants are next in our shortlist at 23.0% projected growth for 2025-35 and $68,380 in 2025 median pay, according to [BLS](https://www.bls.gov/ooh/healthcare/physical-therapist-assistants-and-aides.htm). They will not win a pay ranking against nurse practitioners, but the training route is shorter and the work is hands-on in a way software cannot easily cover. For a career changer who cannot spend years in graduate school, that combination can be the practical winner.",
          "[Information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) round out our shortlist at 21.0% projected growth from 2025 to 2035, adding about 40,600 jobs, with 2025 median pay of $129,180 and about 14,100 openings a year on average over the period. Notice the trade-off with data science: data science grows faster at 34.6%, information security paid more at the 2025 median. Neither figure tells you what a specific employer will offer in 2027, and both fields expect you to keep learning as tools change."
        ],
        "bullets": [
          "Nurse practitioners: 41.0% projected growth, 2025-35; about 137,800 jobs added; $132,300 median pay in 2025 (BLS).",
          "Solar photovoltaic installers: 36.5% projected growth, 2025-35; about 11,300 jobs added; $53,140 median pay in 2025 (BLS).",
          "Data scientists: 34.6% projected growth, 2025-35; about 95,400 jobs added; $120,230 median pay in 2025 (BLS).",
          "Wind turbine service technicians: 29.5% projected growth, 2025-35; about 3,500 jobs added; $64,120 median pay in 2025 (BLS).",
          "Physical therapist assistants: 23.0% projected growth, 2025-35; $68,380 median pay in 2025 (BLS).",
          "Information security analysts: 21.0% projected growth, 2025-35; about 40,600 jobs added; $129,180 median pay in 2025 (BLS)."
        ]
      },
      {
        "heading": "What a strong paycheck looks like after tax and rent",
        "paragraphs": [
          "Now let us put city math next to career math, because a fast-growing job in an expensive city can leave you behind a slower-growing job somewhere cheaper. Start with Toronto. Our benchmark there is CA$100,000, which works out to CA$6,184 a month net after 25.8% in deductions. The rent benchmark is CA$2,382 a month, from TRREB figures for Q3 2026. Subtract rent and CA$3,802 a month remains before food, transport and bills, with rent taking about 39% of take-home pay. The full breakdown is in [the Toronto CA$100K guide](/guides/toronto-100k).",
          "Berlin tells a different story. An €80,000 salary there works out to €4,004 a month net, after 39.9% in deductions, which is a much heavier deduction rate than Toronto. But the rent benchmark is €854 a month warm for 50 square meters, based on Q3 2026 asking rents. Subtract that and €3,150 a month remains, with rent taking only about 21% of take-home pay. Higher deductions, far lower rent share. That is exactly why gross salary comparisons mislead, and why we always show the [tax](/tax) and [rent](/rent) sides together. See [the Berlin €80K guide](/guides/berlin-80k) for the detail.",
          "Sydney sits at the other end on rent. An A$120,000 salary works out to A$7,590 a month net after 24.1% in deductions, the lightest deduction rate of the three. But the rent benchmark is A$3,033 a month, the NSW median for new leases from April to June 2026. That leaves A$4,557 a month after rent, with rent taking about 40% of take-home pay. The leftover amount is the largest of the three in local currency, but so is the rent share. Our [Sydney A$120K guide](/guides/sydney-120k) walks through it, and the [cost of living pages](/cost-of-living) let you compare beyond rent alone."
        ]
      },
      {
        "heading": "Putting the two halves together",
        "paragraphs": [
          "Here is how we would actually use this. If you can take the long training route, nurse practitioner work pairs 41.0% projected growth for 2025-35 with $132,300 in 2025 median pay, and healthcare demand exists in Toronto, Berlin, Sydney and almost everywhere else, subject to local licensing rules that you must check before assuming a qualification travels. If your background is technical, data science at 34.6% growth and information security at 21.0% growth for 2025-35 both paid above $120,000 at the 2025 median, and both can sometimes be done for employers in cheaper cities than the ones hiring most.",
          "If you want hands-on work with a shorter route in, wind turbine, solar and physical therapist assistant roles all grow at 23.0% or more in the BLS 2025-35 projections, but their 2025 median pay, from $53,140 to $68,380, means rent share decides your quality of life. At that pay level, a city where rent takes about 21% of a strong take-home, as in our Berlin benchmark, is a very different life from one where rent takes about 40%, as in our Sydney benchmark. Run your real offer through [job offers](/job-offers) and the [compare tool](/compare) before you decide, and if starting something of your own is on the table, our [business section](/business) covers that angle.",
          "One last caution, and it matters. BLS projections run from a 2025 base to 2035. They do not know about next year, and they are national figures for the United States, while our rent and tax benchmarks are city-specific for Toronto, Berlin and Sydney. Use the BLS list to judge which skills are in rising demand, use local sources to judge openings where you want to live, and use take-home minus rent to judge whether the move actually leaves you ahead. Growth gets you hired. The equation decides whether you get ahead."
        ]
      }
    ],
    "callout": {
      "title": "Growth gets you hired, rent decides if you get ahead",
      "text": "Before chasing the fastest-growing title, subtract tax and rent in the city you would actually live in. Berlin keeps about 79% of take-home after our rent benchmark, Toronto about 61% and Sydney about 60%, even though Sydney has the lightest deductions of the three."
    },
    "related": [
      {
        "label": "Salary needed calculator",
        "href": "/salary-needed",
        "kind": "calculator"
      },
      {
        "label": "Toronto CA$100K guide",
        "href": "/guides/toronto-100k",
        "kind": "guide"
      },
      {
        "label": "Berlin €80K guide",
        "href": "/guides/berlin-80k",
        "kind": "guide"
      },
      {
        "label": "Sydney A$120K guide",
        "href": "/guides/sydney-120k",
        "kind": "guide"
      },
      {
        "label": "LivWorthy Rent Index",
        "href": "/reports/salary-to-rent-index",
        "kind": "report"
      }
    ]
  },
  {
    "slug": "seasonal-christmas-jobs-that-turn-permanent-january-2027",
    "title": "Seasonal Christmas Jobs That Turn Permanent in January 2027: How to Be the One Kept On",
    "description": "Retailers planned 325,000 to 375,000 seasonal hires for the 2026 holidays. Most contracts end in January — here is how seasonal workers become permanent, and which growing roles to aim at next.",
    "excerpt": "Hundreds of thousands of seasonal contracts end in January 2027. A minority of those workers get kept on. The difference is usually visible by mid-December.",
    "date": "2026-12-14",
    "category": "Jobs & Career",
    "readingMinutes": 7,
    "heroStats": [
      {
        "label": "2026 seasonal retail hires (NRF)",
        "value": "325,000–375,000",
        "note": "Planned holiday hiring range"
      },
      {
        "label": "2026 holiday sales forecast (NRF)",
        "value": "$1.013 trillion",
        "note": "Up 4.2% — why stores staffed up"
      },
      {
        "label": "Data scientists, 2024–34 (BLS)",
        "value": "+33.5% growth",
        "note": "Among the fastest-growing AI-linked roles"
      }
    ],
    "sections": [
      {
        "heading": "The short answer: January permanence is decided in December",
        "paragraphs": [
          "For the 2026 holiday season, [the National Retail Federation expected retailers to hire between 325,000 and 375,000 seasonal workers](https://nrf.com/media-center/press-releases/nrf-forecasts-2026-holiday-sales-growth-as-consumers-remain-resilient), supporting forecast holiday sales of $1.013 trillion, up 4.2%. Most of those contracts are designed to end when the season does. But every store, warehouse and delivery operation loses permanent staff in January too — resignations, returns-season reshuffles, new-year restructuring — and the first candidates for those openings are the seasonal workers already trained, already known, and already proven reliable.",
          "That makes the last weeks of December 2026 an audition, whether or not anyone calls it one. Managers deciding whom to keep are not reading CVs; they are remembering who showed up, who handled the rush calmly, and who they would trust on a normal Tuesday in February. This guide covers how to be that person, how to ask for the permanent role properly, and — if the seasonal job still ends — which growing fields to aim at next, with official data. Price any offer against rent with the [salary after tax calculator](/salary-after-tax) and [salary needed](/salary-needed) tools before celebrating the headline wage."
        ]
      },
      {
        "heading": "What managers actually keep: reliability you can prove",
        "paragraphs": [
          "Seasonal hiring is a numbers game; permanent hiring is a trust game. The seasonal workers who convert share unglamorous traits: they arrive on time for unpopular shifts, they learn the till, the stockroom or the route without being chased, they stay pleasant at hour nine of a peak day, and they make the manager's January easier rather than harder. None of that requires talent you do not have. All of it is visible, and all of it is being noticed in the busiest weeks, when character shows.",
          "Make the reliability legible. Volunteer for one shift nobody wants. Learn one extra task — returns, stock counts, opening or closing routines — that permanent staff do. If you spot a recurring problem, fix the small version of it and mention it once, briefly. You are building the sentence your manager will say in January: 'Keep her, she can already do returns and she never missed a shift.' Our guide to [AI-safe jobs AI cannot cover](/jobs/ai-safe-jobs-ai-cannot-cover-2027) explains why hands-on reliability keeps its value, and the [jobs section](/jobs) ranks roles by pay after rent.",
          "Protect the basics while you do it: sleep, transport money, and a phone that stays charged. Seasonal work fails people through exhaustion and logistics more often than through ability. A worker who burns out in the final week loses the audition at the exact moment it is scored."
        ],
        "bullets": [
          "Show up for unpopular shifts; reliability is the audition.",
          "Learn one permanent-staff task: returns, stock, opening or closing.",
          "Be the person who makes January easier, and say so once, clearly."
        ]
      },
      {
        "heading": "Asking for the permanent role, properly and early",
        "paragraphs": [
          "Do not wait to be discovered. In mid-to-late December 2026, once you have a few good weeks behind you, tell your manager directly that you want to stay on permanently if a role opens, and ask what would make that possible. That conversation does three things: it puts your name in the January pile before the pile forms, it tells you whether conversion is realistic at this location, and it may surface openings at sister stores or in the warehouse that never get advertised externally.",
          "Bring specifics, not just enthusiasm: the shifts you can cover, the tasks you can already do, any flexibility on location or hours. If the answer is 'maybe, depends on January budgets', ask when the decision happens and whether you can be considered for returns-season or stocktake work in the meantime — January returns are real work that keeps you inside the building while budgets settle. If the answer is a clear no, ask for a reference while your good weeks are fresh, and ask which nearby employers hire in January. The [job offers](/job-offers) tool helps compare whatever comes next, and [compare two cities](/compare) matters if the permanent role means moving.",
          "Get any promise in writing. A verbal 'we'll keep you on' in December can evaporate in a January budget meeting; an email or contract cannot. Until it is written, keep applying elsewhere — hope is not a January income plan, and the [budgeting section](/budgeting) covers bridging a gap month without card debt."
        ]
      },
      {
        "heading": "If it ends anyway: aim at growth, with BLS data",
        "paragraphs": [
          "Some seasonal jobs end no matter how well you perform, because the headcount genuinely disappears. The move then is to aim the January search at fields that are growing, using official projections rather than vibes. [The Bureau of Labor Statistics, examining AI, information technology and employment for 2024–34, highlights data scientists growing 33.5%](https://www.bls.gov/opub/ted/2026/artificial-intelligence-information-technology-and-employment-2024-34.htm) — a reminder that the AI era creates roles as well as threatening them. BLS also publishes [AI exposure categories](https://www.bls.gov/emp/publications/ai-exposure-categories.htm) that separate theoretical exposure from observed use, and is explicit that exposure does not automatically mean job loss.",
          "You do not need to become a data scientist by February. The practical reading is directional: roles combining hands-on work, customer trust and basic digital fluency — the exact mix seasonal retail and logistics just trained you in — sit on the safer side of those categories. Our guide to the [fastest-growing jobs in 2027](/jobs/fastest-growing-jobs-2027-pay-and-rent) ranks options by verified pay and rent, and [AI-safe jobs](/jobs/ai-safe-jobs-ai-cannot-cover-2027) does the same for hands-on roles. Test any wage against local rent in [cost of living](/cost-of-living) before accepting, because a permanent job that cannot cover rent is a slower problem, not a solution.",
          "Use the seasonal reference immediately, while the manager remembers your December. A reference that says 'hired for Christmas, kept through returns, would rehire permanently' is worth more in January than a polished CV with no recent proof."
        ],
        "bullets": [
          "Data scientists: +33.5% projected growth, 2024–34 (BLS).",
          "BLS AI exposure categories: exposure is not the same as job loss.",
          "Hands-on skill plus digital fluency is the durable combination."
        ]
      },
      {
        "heading": "The money side: seasonal pay, January rent",
        "paragraphs": [
          "Seasonal work often pays weekly or fortnightly, which feels like abundance in December and becomes a cliff in January. Treat December's extra shifts as January's rent arriving early: set aside the January housing payment before gift spending touches it. On our flagship numbers, benchmark one-bedroom rent is $2,729 in New York on HUD FY2027 figures and £1,774 in London on ONS October 2026 averages — a permanent role has to clear rent like that with room to spare, which is why the [rent section](/rent) and [salary vs city](/salary-vs-city) belong in a job search.",
          "If conversion happens, check the permanent package beyond the wage: guaranteed hours, sick pay, holiday accrual, pension contributions and shift patterns decide what the job is really worth. A slightly lower wage with guaranteed hours usually beats a higher wage with unpredictable scheduling, because rent is not unpredictable. The [New York $100K guide](/guides/nyc-100k) shows how a full salary stack looks after tax, and the [budget tool](/tools/budget-calculator) turns an offer into a month you can actually live.",
          "And if January brings a gap, bridge it without expensive credit. Card balances at the Federal Reserve's 22.36% average APR turn a one-month gap into a year of payments, as our [Christmas card debt guide](/debt/christmas-card-debt-payoff-date-22-36-apr-2027) shows. A smaller, honest January beats a financed one."
        ]
      },
      {
        "heading": "Your December-to-January checklist",
        "paragraphs": [
          "This week: tell your manager you want to stay, learn one permanent task, and protect your reliability through the peak. Before Christmas: ask when January decisions happen and whether returns-season work exists. In January: get any offer in writing, check guaranteed hours against rent, and keep applying until the contract is signed. If it ends: use the reference immediately and aim at growing, hands-on-plus-digital roles using BLS data rather than guesswork.",
          "Between 325,000 and 375,000 people were hired for this season. Most contracts end. The ones that do not end usually belong to workers who treated December as an audition and January as a negotiation — both of which you can still do, starting this week. Explore the [jobs section](/jobs) and [saving section](/saving) for the next steps."
        ]
      }
    ],
    "callout": {
      "title": "The seasonal-to-permanent verdict",
      "text": "Retailers planned 325,000–375,000 seasonal hires for 2026 (NRF). Conversion to permanent work in January 2027 goes to workers who prove reliability in December, ask early and specifically, and get the offer in writing — while BLS data, like data scientists growing 33.5% over 2024–34, points the fallback search toward growing roles."
    },
    "related": [
      {
        "label": "Jobs & Career Hub",
        "href": "/jobs",
        "kind": "guide"
      },
      {
        "label": "Fastest-Growing Jobs 2027",
        "href": "/jobs/fastest-growing-jobs-2027-pay-and-rent",
        "kind": "guide"
      },
      {
        "label": "AI-Safe Jobs 2027",
        "href": "/jobs/ai-safe-jobs-ai-cannot-cover-2027",
        "kind": "guide"
      },
      {
        "label": "Salary After Tax Calculator",
        "href": "/salary-after-tax",
        "kind": "calculator"
      },
      {
        "label": "Job Offers Comparison",
        "href": "/job-offers",
        "kind": "calculator"
      }
    ]
  }
];
