import type { Guide } from "./types";

export const guides: Guide[] = [
  {
    slug: "does-medicare-cover-senior-living",
    title: "Does Medicare cover senior living?",
    summary:
      "Medicare pays for medical care, not for the day-to-day help most people get in assisted living or a long-term nursing home stay. Here is what it does cover, what it doesn’t, and where other help may come from.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Medicare does not pay rent, meals or personal care in assisted living or memory care.",
      "Medicare can cover a short skilled nursing facility stay, up to 100 days per benefit period, only after a qualifying inpatient hospital stay and only while daily skilled care is needed.",
      "Medicare covers hospice and part-time home health care for people who qualify, wherever they live.",
      "Medicaid, VA benefits and long-term care insurance are the main sources of help with long-term care costs. Rules vary by state.",
      "A free State Health Insurance Assistance Program (SHIP) counselor can check your parent’s exact coverage."
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        blocks: [
          {
            p: "Medicare is health insurance. It pays for doctors, hospitals, therapy and other medical care. It does not pay for long-term care, which Medicare calls “custodial care.” That is help with everyday tasks like bathing, dressing, eating and using the bathroom."
          },
          {
            p: "Most of what people pay for in [assisted living](/assisted-living) and [memory care](/memory-care) is custodial care plus room and board. So Medicare won’t pay the monthly bill. The same is true for a long-term stay in a [nursing home](/nursing-homes) and for hourly [in-home care](/in-home-care) that only helps with daily tasks. Medicare Supplement (Medigap) policies don’t cover it either."
          },
          {
            p: "Your mom’s Medicare still matters after she moves. It keeps paying for her doctor visits, hospital care, lab work and covered prescriptions, just as it did at home."
          }
        ]
      },
      {
        id: "skilled-nursing",
        heading: "Short stays in a skilled nursing facility",
        blocks: [
          {
            p: "Medicare Part A can pay for a short stay in a skilled nursing facility (SNF), often after a hospital stay for a fall, stroke or surgery. The goal is recovery, not long-term living. Your parent must meet all of these conditions:"
          },
          {
            ul: [
              "A qualifying inpatient hospital stay of at least 3 days in a row. The day of discharge doesn’t count.",
              "Time spent “under observation” or in the emergency room doesn’t count, even overnight. Ask the hospital, “Is my dad admitted as an inpatient, or here under observation?”",
              "Entering the SNF within a short time of leaving the hospital, generally 30 days.",
              "A doctor says your parent needs daily skilled nursing or therapy for a condition treated in the hospital.",
              "The facility is Medicare-certified."
            ]
          },
          {
            p: "Coverage is limited to 100 days in each benefit period. For days 1 to 20, your parent pays nothing after the Part A deductible. For days 21 to 100, there is a daily coinsurance amount. After day 100, your parent pays all costs. The deductible and coinsurance change every year, so check [Medicare’s skilled nursing page](https://www.medicare.gov/coverage/skilled-nursing-facility-care) for this year’s amounts."
          },
          {
            p: "The 100 days are a limit, not a promise. Coverage stops once your parent no longer needs daily skilled care, even if they still need help with daily tasks. Ask the facility early what happens next and who pays. If your parent will stay on as a long-term resident, the facility’s business office can explain the daily rate and whether it accepts Medicaid."
          },
          {
            tip: "If the hospital changed your parent from inpatient to observation status, you may be able to appeal. Medicare.gov explains how. Ask the hospital case manager about status before discharge planning starts."
          }
        ]
      },
      {
        id: "home-health-hospice",
        heading: "Home health care and hospice",
        blocks: [
          {
            p: "Medicare covers home health care for people who are homebound and need part-time or occasional skilled care, like nursing, wound care or physical therapy. A doctor or other provider must see your parent in person and order the care, and a Medicare-certified agency must provide it. When your parent qualifies, an aide can also help with bathing and dressing while the skilled care continues."
          },
          {
            p: "Medicare home health does not cover 24-hour care, meal delivery, cleaning or shopping, or personal care when that is the only help needed. Those services are what most families hire privately. See our guide to [hiring in-home help](/resources/hiring-in-home-help)."
          },
          {
            p: "[Hospice](/hospice) is covered under Part A for people with a terminal illness and a life expectancy of 6 months or less who choose comfort care instead of treatment to cure the illness. Hospice can come to your parent wherever they live, including assisted living or a nursing home. Medicare pays for the hospice care itself. It does not pay room and board where your parent lives."
          }
        ]
      },
      {
        id: "medicare-advantage",
        heading: "If your parent has a Medicare Advantage plan",
        blocks: [
          {
            p: "Medicare Advantage plans must cover what Original Medicare covers, but their rules and costs can differ. Some plans waive the 3-day hospital stay rule for skilled nursing care. Some charge copays during the first 20 days that Original Medicare wouldn’t. Some offer extra benefits that Original Medicare doesn’t."
          },
          {
            p: "Don’t assume an extra benefit will pay for assisted living. Call the number on the plan card and ask: “What does this plan cover for skilled nursing, home health and in-home support, and what are the limits?” Ask for the answer in writing or find it in the plan’s Evidence of Coverage."
          }
        ]
      },
      {
        id: "other-help",
        heading: "Where help with long-term care may come from",
        blocks: [
          {
            p: "Most families pay for senior living with their parent’s income and savings, sometimes with help from family. Other sources may cover part of the cost:"
          },
          {
            ul: [
              "Medicaid pays for long-term nursing home care for people who qualify, and many states also pay for some care at home or in assisted living. Medicaid has income and asset limits, and the rules vary by state.",
              "VA benefits may help veterans and surviving spouses. See [using VA benefits for assisted living](/resources/using-va-benefits-for-assisted-living).",
              "A long-term care insurance policy, if your parent bought one. See [long-term care insurance, explained](/resources/long-term-care-insurance-explained)."
            ]
          },
          {
            p: "Medicaid planning is complex. Rules about gifts, the home and a spouse who stays at home can affect eligibility. Before moving money or selling a house, talk with an elder law attorney or your state Medicaid office."
          }
        ]
      },
      {
        id: "next-steps",
        heading: "What to do next",
        blocks: [
          {
            checklist: [
              "Find your parent’s Medicare card and any plan or supplement cards.",
              "Call your State Health Insurance Assistance Program (SHIP) for free, unbiased Medicare counseling. The [Eldercare Locator](https://eldercare.acl.gov) can connect you.",
              "If a hospital stay is happening now, ask whether your parent is an inpatient or under observation.",
              "Ask your state Medicaid office about long-term care eligibility, even if you think your parent won’t qualify yet.",
              "Use our [cost estimator](/cost-estimator) to get a rough idea of what care might cost.",
              "Talk with a [free care advisor](/request?type=advice) about options in your area."
            ]
          },
          {
            p: "When you compare nursing homes, our nursing home profiles show Medicare star ratings, staffing and inspection results from Medicare Care Compare. You can [search by ZIP code](/search) and [save communities to compare](/saved)."
          }
        ]
      }
    ],
    sources: [
      { label: "Medicare.gov: Long-term care", url: "https://www.medicare.gov/coverage/long-term-care" },
      { label: "Medicare.gov: Skilled nursing facility care", url: "https://www.medicare.gov/coverage/skilled-nursing-facility-care" },
      { label: "Medicare.gov: Home health services", url: "https://www.medicare.gov/coverage/home-health-services" },
      { label: "Medicare.gov: Hospice care", url: "https://www.medicare.gov/coverage/hospice-care" },
      { label: "ACL: Medicaid and long-term care", url: "https://acl.gov/ltc/medicare-medicaid-and-more/medicaid" }
    ]
  },
  {
    slug: "using-va-benefits-for-assisted-living",
    title: "Using VA benefits for assisted living",
    summary:
      "VA benefits won’t pay assisted living rent, but a VA pension with Aid and Attendance can add monthly income, and VA health care may cover some services. Here is who may qualify and how to apply without paying for help.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "VA does not pay assisted living rent, but it may pay for some extra services, and a pension can help with the bill.",
      "Aid and Attendance and Housebound are added to a VA pension. Your parent must qualify for the pension first.",
      "The pension is for wartime veterans and survivors with limited income and net worth. VA sets the limits each year.",
      "State Veterans Homes offer nursing home, domiciliary or adult day care. Each state sets its own rules and costs.",
      "Help applying is free from VA-accredited representatives. Be wary of anyone who charges to file a first claim."
    ],
    sections: [
      {
        id: "what-va-pays",
        heading: "What VA does and doesn’t pay for",
        blocks: [
          {
            p: "Start by finding out what your parent already has. Is your dad enrolled in VA health care? Does he or your mom already get a VA payment? The answers shape which steps come next."
          },
          {
            p: "VA does not pay a veteran’s rent in an [assisted living](/assisted-living) community. Rent usually includes the apartment, meals and basic services. VA may pay for some extra services your dad needs there, like a visiting nurse, if he is enrolled in VA health care and VA decides he needs them."
          },
          {
            p: "The more common way VA helps is with money. A VA pension, with an added Aid and Attendance or Housebound payment, goes to the veteran or surviving spouse each month. Families often use it toward the cost of care."
          }
        ]
      },
      {
        id: "pension-aid-attendance",
        heading: "The VA pension and Aid and Attendance",
        blocks: [
          {
            p: "The Veterans Pension is a monthly payment for wartime veterans with limited income and net worth. Aid and Attendance and Housebound are extra amounts added to that pension. Your parent must be eligible for the pension to get them. Surviving spouses may qualify for a survivors pension with the same add-ons."
          },
          {
            p: "For the pension, a veteran generally must not have a dishonorable discharge and must meet a wartime service rule. For example, someone who began active duty before September 8, 1980, needs at least 90 days of active duty with at least 1 day during a recognized wartime period. Later service has different rules. The veteran also must be 65 or older, or have a permanent and total disability, or live in a nursing home for long-term care because of a disability, or get SSDI or SSI."
          },
          {
            p: "Income and net worth must be under limits set by Congress. Net worth counts savings and property but not the home, car or most furnishings, and it includes a spouse’s net worth. The limits and pension rates change each year. Check [VA’s pension rates page](https://www.va.gov/pension/veterans-pension-rates/) for current figures."
          },
          {
            p: "Aid and Attendance may apply if your parent needs another person’s help with daily activities like bathing, eating or dressing, is in bed much of the day because of illness, lives in a nursing home because of lost mental or physical abilities, or has very limited eyesight. Housebound may apply if a permanent disability keeps your parent at home most of the time. A person can’t get both at once."
          }
        ]
      },
      {
        id: "other-va-care",
        heading: "VA health care, community care and State Veterans Homes",
        blocks: [
          {
            p: "If your parent is enrolled in VA health care, VA offers long-term care services when they’re needed and available nearby. These include home-based primary care, homemaker and home health aide visits, adult day health care, [respite care](/respite-care) for family caregivers, [hospice](/hospice) and nursing home care. Some services have copays. Whether VA pays for nursing home care depends on income and service-connected disability."
          },
          {
            p: "State Veterans Homes are owned and run by states, with VA oversight. They provide nursing home, domiciliary or adult day care. Each state sets its own admission rules and costs. Some admit non-veteran spouses and others don’t."
          },
          {
            p: "The best first call is a VA social worker at your parent’s VA medical center. You can also call VA’s caregiver and long-term care line at 877-222-8387. Ask, “What long-term care services is my dad eligible for, and what would they cost him?”"
          }
        ]
      },
      {
        id: "how-to-apply",
        heading: "How to apply",
        blocks: [
          {
            ol: [
              "Gather your parent’s discharge papers (DD214), Social Security number, income records, bank statements and a list of medical expenses, including care costs.",
              "If your parent doesn’t already get a VA pension, apply for it. You can apply online at VA.gov, by mail or in person.",
              "For Aid and Attendance or Housebound, file VA Form 21-2680. A medical examiner, such as your parent’s doctor, must fill out the exam section.",
              "If your parent lives in a nursing home, also include VA Form 21-0779, which the nursing home completes.",
              "Keep copies of everything you send, and write down the date you sent it."
            ]
          },
          {
            p: "VA handles claims in the order they arrive, so it can take time. Keep paying for care as planned while you wait, and keep receipts for care costs."
          },
          {
            p: "If you are applying for a parent who can’t manage their own paperwork, ask VA how you can act for them. You may need a power of attorney or other written permission before VA will talk with you. Note the name of everyone you speak with and the date of each call."
          }
        ]
      },
      {
        id: "free-help",
        heading: "Get free help, and avoid paid “advisors”",
        blocks: [
          {
            p: "You don’t have to file alone. VA accredits three kinds of helpers: Veterans Service Organization (VSO) representatives, attorneys and claims agents. Help from an accredited VSO representative is always free. You can [find an accredited representative or VSO](https://www.va.gov/get-help-from-accredited-representative/find-rep/) on VA.gov. Many county veterans service offices can help too."
          },
          {
            p: "Accredited attorneys and claims agents can charge fees only after VA decides your parent’s first claim, and only with a signed fee agreement on file with VA. Anyone who wants money up front to file a first pension claim is a red flag."
          },
          {
            tip: "Be careful with anyone who offers to “qualify” your parent for VA benefits by moving assets into trusts or annuities. These moves can cost money, tie up savings and may affect Medicaid eligibility later. Get advice from a VA-accredited representative or an elder law attorney first."
          },
          {
            p: "If someone who isn’t accredited is helping prepare a VA claim, you can file a complaint with VA’s Office of General Counsel."
          }
        ]
      },
      {
        id: "next-steps",
        heading: "Putting it together",
        blocks: [
          {
            p: "A VA pension rarely covers the whole cost of senior living, but it can make a real difference. Plan the full budget with all sources in mind. Our guide to [budgeting for senior living](/resources/budgeting-for-senior-living) can help. When you tour communities, ask whether they have worked with VA-funded residents before and how they handle the wait for a claim. You can also talk with a [free care advisor](/request?type=advice)."
          }
        ]
      }
    ],
    sources: [
      { label: "VA: Aid and Attendance benefits and Housebound allowance", url: "https://www.va.gov/pension/aid-attendance-housebound/" },
      { label: "VA: Eligibility for Veterans Pension", url: "https://www.va.gov/pension/eligibility/" },
      { label: "VA: Assisted living facilities", url: "https://www.va.gov/GERIATRICS/pages/Assisted_Living.asp" },
      { label: "VA: State Veterans Homes", url: "https://www.va.gov/GERIATRICS/pages/State_Veterans_Homes.asp" },
      { label: "VA: Nursing homes, assisted living, and home health care", url: "https://www.va.gov/health-care/about-va-health-benefits/long-term-care/" },
      { label: "VA: Accredited representative FAQs", url: "https://www.va.gov/resources/va-accredited-representative-faqs/" }
    ]
  },
  {
    slug: "long-term-care-insurance-explained",
    title: "Long-term care insurance, explained",
    summary:
      "If your parent has a long-term care insurance policy, it may help pay for in-home care, assisted living or a nursing home. Here is how these policies work and how to start a claim.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Long-term care insurance pays for help with daily tasks, which Medicare and regular health insurance don’t cover.",
      "Most policies start paying when a person needs help with two of six daily activities or has a cognitive impairment.",
      "There is usually a waiting period, called the elimination period, before benefits begin.",
      "Benefits are capped by a daily or monthly amount and a lifetime maximum. Read the policy to learn both.",
      "Call the insurer early. Ask for a claim packet and keep copies of every form and bill."
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What long-term care insurance does",
        blocks: [
          {
            p: "Long-term care insurance is designed to pay for personal and custodial care. That means help with bathing, dressing, eating and other everyday tasks. Depending on the policy, it may pay for care at home, in adult day programs, in [assisted living](/assisted-living), in [memory care](/memory-care) or in a [nursing home](/nursing-homes). This is care that [Medicare doesn’t cover](/resources/does-medicare-cover-senior-living)."
          },
          {
            p: "Every policy is different. Before you plan around it, find the policy and read it, or ask the insurer to send a copy and a summary of benefits."
          },
          {
            p: "If you can’t find the paperwork, look through your parent’s files, bank statements and mail for premium bills or letters from an insurance company. A financial advisor or former employer may also know about a policy bought years ago. Once you know the company, call and ask whether the policy is still in force. A policy can lapse if premiums stopped, so ask about any grace period or reinstatement rules too."
          }
        ]
      },
      {
        id: "key-terms",
        heading: "The terms that matter most",
        blocks: [
          {
            ul: [
              "Benefit trigger. The condition that makes your parent eligible. Most policies pay when a person needs help with two or more of six activities of daily living (such as bathing, dressing, eating, using the toilet, moving in and out of a bed or chair, and continence) or has a cognitive impairment, such as dementia.",
              "Elimination period. A waiting period after your parent meets the trigger and before the policy pays. Many policies use 30, 60 or 90 days. Your parent pays for care during this time. Some policies count only days when paid care was received.",
              "Daily or monthly benefit. The most the policy pays for a day or a month of care.",
              "Lifetime maximum. The total the policy will ever pay. Some policies pay for a set number of years. Very few have no limit.",
              "Inflation protection. An optional feature that raises the benefit over time. If your parent bought it, today’s benefit may be higher than the amount on the original paperwork.",
              "Covered settings. Some policies cover only certain kinds of care or require licensed providers. Check before you hire help or sign a lease."
            ]
          },
          {
            p: "Most policies reimburse actual costs up to the daily limit. Some pay a set cash amount for each day your parent meets the trigger, whether or not paid care is used. Knowing which kind your parent has changes how you budget."
          }
        ]
      },
      {
        id: "filing-a-claim",
        heading: "How to file a claim",
        blocks: [
          {
            ol: [
              "Find the policy number and the insurer’s claims phone number. Check old bank statements for premium payments if you can’t find the paperwork.",
              "Call the insurer as soon as your parent may need care. Ask for a claim packet and ask how the elimination period works under this policy.",
              "Expect an assessment. Most insurers send a nurse or social worker to assess your parent’s needs, or review records from the doctor.",
              "The insurer approves a plan of care that lists the benefits your parent can use.",
              "Send bills and care notes on the schedule the insurer asks for. Keep copies of everything.",
              "Ask whether premiums stop while benefits are being paid. Many policies have this feature, but not all."
            ]
          },
          {
            p: "If you are helping your parent, the insurer may need written permission, such as a power of attorney, before it will talk with you. Ask what form they accept."
          },
          {
            tip: "If a claim is denied, ask for the reason in writing and for the appeal steps. Your state insurance department can answer questions and take complaints. The NAIC lists every state’s department."
          }
        ]
      },
      {
        id: "hybrid-and-partnership",
        heading: "Hybrid policies and state Partnership programs",
        blocks: [
          {
            p: "Some people have long-term care coverage built into a life insurance policy or annuity, sometimes called a hybrid policy or a rider. These work differently. Using the long-term care benefit may reduce the death benefit. Call the insurer and ask how a long-term care claim works under that specific policy."
          },
          {
            p: "Some states have Long-Term Care Partnership programs. A Partnership-qualified policy can protect some assets if your parent later applies for Medicaid. In general, the amount protected matches what the policy paid in benefits. Rules vary by state. Your state insurance department can tell you whether a policy is Partnership-qualified, and the insurer can usually confirm it from the policy records. An elder law attorney can explain what it means for Medicaid planning."
          }
        ]
      },
      {
        id: "if-buying",
        heading: "If you’re thinking of buying a policy",
        blocks: [
          {
            p: "Premiums depend on age when you buy, the daily benefit, how many years it pays and options like inflation protection. Most policies require health questions, so people already needing care often can’t qualify. Insurers can raise premiums on existing policies, so ask for the company’s rate increase history before you buy."
          },
          {
            p: "Compare written quotes, read the outline of coverage and ask your state insurance department or a SHIP counselor if you have questions. They don’t sell insurance."
          }
        ]
      },
      {
        id: "next-steps",
        heading: "Planning around the policy",
        blocks: [
          {
            p: "Ask the insurer which providers qualify before you choose one. Some policies pay only licensed agencies or licensed communities, and some won’t pay a family member for care. If your parent is touring communities, ask each one whether it has worked with this insurer and will send the records the insurer needs. That small step can prevent a denied bill later. Keep a simple log of care dates, hours and costs from the first day. It helps you track the elimination period and match each bill to what the insurer pays."
          },
          {
            p: "Write down the daily benefit, elimination period and lifetime maximum. Then compare them with real quotes from communities or agencies. Our [cost estimator](/cost-estimator) can give a rough starting point, and our guide to [budgeting for senior living](/resources/budgeting-for-senior-living) helps you fill the gap. A [free care advisor](/request?type=advice) can help you find options the policy covers."
          }
        ]
      }
    ],
    sources: [
      { label: "ACL: What is long-term care insurance?", url: "https://acl.gov/ltc/costs-and-who-pays/what-is-long-term-care-insurance" },
      { label: "ACL: Receiving long-term care insurance benefits", url: "https://acl.gov/ltc/costs-and-who-pays/what-is-long-term-care-insurance/receiving-long-term-care-insurance-benefits" },
      { label: "ACL: Where to look for long-term care insurance (State Partnership Programs)", url: "https://acl.gov/ltc/costs-and-who-pays/what-is-long-term-care-insurance/where-to-look-for-long-term-care-insurance" },
      { label: "NAIC: State insurance departments", url: "https://content.naic.org/state-insurance-departments" },
      { label: "Medicare.gov: Long-term care", url: "https://www.medicare.gov/coverage/long-term-care" }
    ]
  },
  {
    slug: "budgeting-for-senior-living",
    title: "Budgeting for senior living",
    summary:
      "Comparing a community’s monthly fee with your parent’s mortgage is misleading. Use this worksheet to compare the full cost of staying home with the full cost of moving, and learn which questions keep surprises off the bill.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Compare the full cost of staying home, including paid care hours, with the full cost of a community.",
      "List every income source your parent has, including benefits they may not be using yet.",
      "Ask each community how fees rise over time and how care levels are priced.",
      "Plan for care needs to grow. Budget for next year, not just this month.",
      "Get the fee schedule in writing before you sign."
    ],
    sections: [
      {
        id: "start-with-income",
        heading: "Start with what your parent has",
        blocks: [
          {
            p: "Before you look at prices, list what your parent can put toward care each month and in total. Sit down with bank statements and benefit letters. If siblings will help, agree on it early and write it down. Our guide to [sharing care among siblings](/resources/sharing-care-among-siblings) can help with that talk."
          },
          {
            checklist: [
              "Social Security and any pensions",
              "Retirement account withdrawals",
              "Savings and investments",
              "Money from selling or renting the home, if that is the plan",
              "A long-term care insurance policy (see [long-term care insurance, explained](/resources/long-term-care-insurance-explained))",
              "VA pension or Aid and Attendance, if your parent may qualify (see [using VA benefits](/resources/using-va-benefits-for-assisted-living))",
              "Help from family members",
              "Medicaid, if your parent may qualify now or later. Rules vary by state."
            ]
          }
        ]
      },
      {
        id: "cost-of-staying-home",
        heading: "Worksheet: the real cost of staying home",
        blocks: [
          {
            p: "Staying home can look cheaper because the mortgage may be paid off. But many costs add up, especially once your parent needs regular help. Write down a monthly amount for each line:"
          },
          {
            checklist: [
              "Mortgage or rent",
              "Property taxes and homeowner’s insurance (divide the yearly bill by 12)",
              "Utilities: electric, gas, water, trash, phone, internet, TV",
              "Home repairs, yard work and snow removal",
              "Home safety changes, like grab bars, ramps or a stair lift",
              "Groceries and meal delivery",
              "Paid in-home care: hours per week times the hourly rate, times about 4.3",
              "Overnight or weekend care, if needed",
              "Housekeeping and laundry help",
              "Transportation: car costs, rides, gas",
              "Medical alert system or monitoring",
              "Adult day program or [respite care](/respite-care) so a family caregiver can rest",
              "Activities and social outings",
              "Unpaid family care time, and any income a family caregiver gives up"
            ]
          },
          {
            p: "The last line has no bill, but it is real. If a daughter is cutting work hours to help, that is part of the cost. See [caring for the caregiver](/resources/caring-for-the-caregiver)."
          },
          {
            p: "To estimate care hours, think about a normal week. Who helps your dad get up, shower and dress? Who makes his meals, manages his pills and drives him to appointments? Who checks on him at night? Count the hours family covers now, then count the hours that would need to be paid if family stepped back. Call two or three local home care agencies for their hourly rates and minimum visit lengths, since these vary by area."
          }
        ]
      },
      {
        id: "cost-of-community",
        heading: "Worksheet: the real cost of a community",
        blocks: [
          {
            p: "A community’s monthly fee often covers housing, utilities, most meals, housekeeping and activities. Care and extras may cost more. Fill in these lines for each place you are considering:"
          },
          {
            checklist: [
              "Base monthly fee for the apartment size you want",
              "Care or level-of-care fee, based on your parent’s assessment",
              "Medication management fee",
              "Memory care fee, if needed",
              "One-time move-in or community fee",
              "Security deposit",
              "Second-person fee, if a couple moves in",
              "Extras: laundry, guest meals, beauty salon, cable, phone, transportation to appointments",
              "Incontinence supplies and personal items",
              "Health insurance premiums and copays (these continue after the move)",
              "Moving costs and any new furniture",
              "Ongoing costs of the old home until it is sold"
            ]
          },
          {
            p: "Use our [cost estimator](/cost-estimator) for a rough starting estimate. Then replace it with written quotes from the communities you tour. [Save communities](/saved) so you can compare them side by side."
          }
        ]
      },
      {
        id: "fee-increases",
        heading: "Questions to ask about fee increases and care levels",
        blocks: [
          {
            p: "The first month’s price is only part of the picture. Ask every community these questions and get the answers in writing:"
          },
          {
            ul: [
              "How often do you raise the monthly fee, and how much notice do you give?",
              "How much has the fee gone up each year for the past few years?",
              "How do you decide my mom’s care level, and how often do you reassess it?",
              "What does each care level include, and what does it cost?",
              "If her needs change, will you raise the fee right away or at the next reassessment?",
              "Which services are always extra, and what do they cost?",
              "What happens if her money runs out? Do you accept Medicaid, now or after a private-pay period?",
              "If she moves to a hospital, nursing home or another community, how much notice is needed and what refunds apply?"
            ]
          },
          {
            p: "The residency agreement should match what you were told. Our guide to [reading a residency agreement](/resources/reading-a-residency-agreement) shows what to look for."
          },
          {
            tip: "Don’t sign under pressure. If a community offers a move-in discount that expires soon, ask for the full fee schedule and agreement to review at home first."
          }
        ]
      },
      {
        id: "plan-ahead",
        heading: "Make the budget last",
        blocks: [
          {
            p: "Once both worksheets are filled in, put the totals side by side with your parent’s monthly income. The gap between them is what savings, insurance, benefits or family help must cover. Divide your parent’s savings by that monthly gap to see roughly how many months the money would last. It is a rough number, but it turns a vague worry into something you can plan around."
          },
          {
            p: "Remember that cost isn’t the only measure. A move may cost more on paper but bring safety, meals, company and rest for a worn-out caregiver. Talk about those trade-offs openly with your parent."
          },
          {
            p: "Care needs usually grow over time. When you compare options, ask how long your parent’s money would last if costs rise and care needs increase. A choice that fits today may not fit in three years."
          },
          {
            ul: [
              "Run the numbers for this year and for a higher care level later.",
              "Keep a cash cushion for surprises, like a hospital stay or a move.",
              "Ask an elder law attorney or financial planner before selling the home or moving large sums, since it can affect taxes and Medicaid eligibility.",
              "Revisit the budget once a year or when care needs change."
            ]
          },
          {
            p: "If the numbers feel overwhelming, a [free care advisor](/request?type=advice) can help you find options that fit your parent’s budget. Our guide to [understanding the costs of senior living](/resources/understanding-the-costs-of-senior-living) explains how each type of care is priced."
          }
        ]
      }
    ],
    sources: [
      { label: "Medicare.gov: Long-term care", url: "https://www.medicare.gov/coverage/long-term-care" },
      { label: "ACL: Medicaid and long-term care", url: "https://acl.gov/ltc/medicare-medicaid-and-more/medicaid" },
      { label: "ACL: What is long-term care insurance?", url: "https://acl.gov/ltc/costs-and-who-pays/what-is-long-term-care-insurance" },
      { label: "VA: Eligibility for Veterans Pension", url: "https://www.va.gov/pension/eligibility/" }
    ]
  },
  {
    slug: "understanding-the-costs-of-senior-living",
    title: "Understanding the costs of senior living",
    summary:
      "Each type of senior living is priced differently, and many communities don’t post prices online. Here is how pricing usually works, what tends to be included, and how to get a clear quote.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Prices vary widely by location, apartment size and care needs. A quote is personal to your parent.",
      "Independent living is mostly rent and services. Assisted living and memory care add care fees.",
      "Nursing homes usually charge a daily rate. Medicare covers only short skilled stays.",
      "Continuing care retirement communities often charge an entry fee plus a monthly fee.",
      "Ask for a written fee schedule that lists what is included and what costs extra."
    ],
    sections: [
      {
        id: "why-prices-vary",
        heading: "Why prices are hard to find",
        blocks: [
          {
            p: "Many communities don’t publish prices. That can feel frustrating, but there is a reason. The cost depends on the apartment, the area and how much care your parent needs. Two people in the same building can pay very different amounts."
          },
          {
            p: "Most communities give a price only after an assessment of your parent’s needs. You can still ask for the base rent range and the care fee schedule before a tour. If a community won’t share any numbers until you visit, it is fair to ask why. A good community will explain its pricing plainly and answer follow-up questions without pressure. Write down who gave you each number and the date, since prices and specials change."
          },
          {
            p: "Prices vary widely by location and care needs, so we don’t list typical prices. Our [cost estimator](/cost-estimator) can give a rough estimate. Real quotes from communities near your parent are what count. Start with a [search by ZIP code](/search)."
          }
        ]
      },
      {
        id: "by-type",
        heading: "How each type of care is usually priced",
        blocks: [
          {
            ul: [
              "[Independent living](/independent-living) is usually a monthly rent that covers the apartment, some meals, activities and maintenance. Personal care isn’t included. If your parent needs help, the family often hires an outside aide.",
              "[Assisted living](/assisted-living) usually has a base monthly fee for the apartment, meals and services, plus a care fee. Some use care levels or tiers. Others charge for each service, or offer one all-inclusive rate.",
              "[Memory care](/memory-care) usually costs more than assisted living because of extra staff, training and a secure setting. It may be one all-inclusive rate or a base fee plus care levels.",
              "[Nursing homes](/nursing-homes) usually charge a daily rate. A private room costs more than a shared room. Medicare covers only a short skilled nursing stay for people who qualify. Medicaid covers long-term nursing home care for people who qualify.",
              "[In-home care](/in-home-care) is usually billed by the hour. Agencies may have a minimum number of hours per visit. Overnight and live-in care are priced separately.",
              "[Continuing care retirement communities](/continuing-care) often charge a large one-time entry fee plus a monthly fee. Contracts differ in how much future care is included and how much of the entry fee is refundable."
            ]
          }
        ]
      },
      {
        id: "included-vs-extra",
        heading: "What’s included and what’s extra",
        blocks: [
          {
            p: "Never assume. Ask each community to show you a list of what the monthly fee covers. Common items that are sometimes included and sometimes extra:"
          },
          {
            ul: [
              "Meals: how many per day, and whether snacks or special diets cost more",
              "Housekeeping and laundry: how often, and whether personal laundry is included",
              "Utilities, cable, phone and internet",
              "Medication management",
              "Help with bathing, dressing and toileting",
              "Incontinence care and supplies",
              "Transportation to doctor visits or shopping",
              "Activities and outings",
              "Escorts to meals or activities",
              "Care during the night"
            ]
          },
          {
            p: "Also ask about one-time charges, like a community fee, move-in fee or deposit, and whether any of it is refundable."
          }
        ]
      },
      {
        id: "care-levels",
        heading: "How care levels and assessments work",
        blocks: [
          {
            p: "In assisted living and memory care, the care fee is usually set after a nurse or care manager meets your parent. They look at how much help your mom needs with bathing, dressing, moving around, eating, toileting and medicines, and whether she has memory problems. The result is a care level or a list of services, each with a price."
          },
          {
            p: "Be there for the assessment if you can. Your parent may say she is fine when she isn’t, or the reverse. Share what you see at home. An honest assessment now avoids a surprise increase a month after move-in."
          },
          {
            ul: [
              "Ask to see the assessment and how each answer affects the price.",
              "Ask how often reassessments happen, and whether you will be told before the fee changes.",
              "Ask what happens if needs grow beyond what the community can handle, and whether a move would be required."
            ]
          },
          {
            p: "Nursing homes and home care agencies work differently. A nursing home’s daily rate usually covers room, meals and nursing care, with some items billed separately. A home care agency bills for the hours it provides, so the cost rises directly with the hours your parent needs."
          }
        ]
      },
      {
        id: "how-to-ask",
        heading: "How to ask for a clear quote",
        blocks: [
          {
            p: "Call or email with your parent’s basic needs, and ask for these in writing:"
          },
          {
            checklist: [
              "The base monthly fee for each apartment size",
              "The care fee schedule and how care levels are decided",
              "A list of services included and a price list for extras",
              "All one-time fees and deposits",
              "How often fees have gone up, and how much notice is given",
              "Whether they accept long-term care insurance, VA benefits or Medicaid",
              "The residency agreement to read before you decide"
            ]
          },
          {
            p: "Bring the same list to every community so you can compare fairly. Our guides to [questions to ask on a tour](/resources/questions-to-ask-on-a-senior-living-tour) and [comparing communities side by side](/resources/comparing-communities-side-by-side) can help."
          },
          {
            tip: "If one community’s price looks much lower, check what it leaves out. A low base fee with costly care levels can end up higher than an all-inclusive rate. Add up the full monthly total for your parent’s actual needs before you compare."
          }
        ]
      },
      {
        id: "who-pays",
        heading: "Who pays for what",
        blocks: [
          {
            p: "Most families pay for assisted living and memory care from their parent’s income and savings. Medicare does not pay for long-term care. Medicaid covers long-term nursing home care for people who qualify, and many states pay for some care at home or in assisted living. Rules and waiting lists vary by state."
          },
          {
            p: "Learn more in [does Medicare cover senior living?](/resources/does-medicare-cover-senior-living), [using VA benefits for assisted living](/resources/using-va-benefits-for-assisted-living) and [long-term care insurance, explained](/resources/long-term-care-insurance-explained). Then build a full plan with [budgeting for senior living](/resources/budgeting-for-senior-living)."
          },
          {
            p: "When you compare nursing homes, our profiles show Medicare star ratings, staffing and inspection results from Medicare Care Compare. If you want help sorting through quotes, talk with a [free care advisor](/request?type=advice)."
          }
        ]
      }
    ],
    sources: [
      { label: "Medicare.gov: Long-term care", url: "https://www.medicare.gov/coverage/long-term-care" },
      { label: "Medicare.gov: Skilled nursing facility care", url: "https://www.medicare.gov/coverage/skilled-nursing-facility-care" },
      { label: "ACL: Medicaid and long-term care", url: "https://acl.gov/ltc/medicare-medicaid-and-more/medicaid" },
      { label: "Medicare Care Compare", url: "https://www.medicare.gov/care-compare/" }
    ]
  }
];
