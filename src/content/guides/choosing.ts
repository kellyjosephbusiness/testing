import type { Guide } from "./types";

export const guides: Guide[] = [
  {
    slug: "questions-to-ask-on-a-senior-living-tour",
    title: "Questions to ask on a senior living tour",
    summary:
      "A printable list of questions for your visit, grouped by care, staff, safety, meals, activities and costs, plus what to watch for while you walk around.",
    readMinutes: 5,
    checked: "2026-12",
    takeaways: [
      "Bring a printed list and write the answers down. After three tours, the details blur together.",
      "Ask for answers in writing when they involve money, care levels or reasons a resident might have to leave.",
      "What you see matters as much as what you hear. Watch how staff talk to residents and whether the posted activity is really happening.",
      "Visit more than once, at different times of day, and include a mealtime.",
    ],
    sections: [
      {
        id: "before-you-go",
        heading: "Before you go",
        blocks: [
          {
            p: "A tour is a sales visit, and that’s fine. The person showing you around wants you to like the place. Your job is to find out how it works on an ordinary Tuesday, not how it looks on a good afternoon.",
          },
          {
            p: "Write down your loved one’s needs before you go. Think about bathing, dressing, medicines, walking, memory, diet and sleep. You’ll get better answers when you can say, “My dad needs help getting out of bed at night. Who comes, and how fast?”",
          },
          {
            p: "If you can, bring your loved one, or a sibling or friend. One person can ask questions while the other watches. Print this page and take notes on it. You can save each community you visit to your [saved list](/saved) and compare them later.",
          },
        ],
      },
      {
        id: "care-and-staffing",
        heading: "Care and staffing",
        blocks: [
          {
            p: "These questions get at who will actually be helping your loved one each day. Ask to meet a nurse or care manager, not only the sales or marketing staff.",
          },
          {
            checklist: [
              "How do you decide how much care a new resident needs? Who does the assessment, and how often is it repeated?",
              "What care is included in the base price? What costs extra?",
              "Is a nurse on site? During which hours? Who is in charge overnight?",
              "How many care staff work on this floor during the day, in the evening and overnight?",
              "How long have most of your care staff worked here? Do you use agency or temporary staff?",
              "What training do care staff get? Is there dementia training, and how long is it?",
              "Who gives medicines, and how are they tracked?",
              "How do you handle a resident whose needs go up? At what point would they need to move?",
              "How often do doctors, nurse practitioners or therapists visit? Can my loved one keep their own doctor?",
              "How will you tell me about falls, illness or changes in care?",
            ],
          },
        ],
      },
      {
        id: "safety",
        heading: "Safety",
        blocks: [
          {
            checklist: [
              "How do residents call for help from their room and bathroom? How long does it usually take for someone to come?",
              "What happens after a fall? Who is called, and when?",
              "What is the plan for fires, storms and power outages? Is there a backup generator?",
              "Who can come and go? How are doors monitored at night?",
              "Can I see your most recent state inspection or survey report?",
              "For a nursing home, can I see your Medicare star rating and inspection history?",
            ],
          },
          {
            p: "Assisted living is licensed by the state, and the rules differ a lot from state to state. Nursing homes that take Medicare or Medicaid also follow federal rules, and their inspection results are posted on Medicare’s Care Compare. Our [nursing home](/nursing-homes) profiles show those star ratings and inspection results. Assisted living profiles show state license information.",
          },
        ],
      },
      {
        id: "meals-and-daily-life",
        heading: "Meals, activities and daily life",
        blocks: [
          {
            checklist: [
              "Can we see this week’s menu? Can we stay for a meal?",
              "Can you handle special diets, like low-salt, diabetic or soft foods?",
              "Are meal times set, or flexible? Can residents eat in their room?",
              "Can family join for meals? Is there a cost?",
              "Can I see this month’s activity calendar? Are there activities in the evening and on weekends?",
              "Is there transportation to doctor visits, stores or church? Is there a fee?",
              "Can residents bring their own furniture? Pets?",
              "What are the visiting hours?",
              "Can residents keep their own schedule for waking up, bathing and going to bed?",
            ],
          },
        ],
      },
      {
        id: "costs-and-contract",
        heading: "Costs and the contract",
        blocks: [
          {
            checklist: [
              "What is the monthly rate, and what does it cover?",
              "Is there an entrance fee, community fee or deposit? Is any of it refundable?",
              "How are care levels priced? What would move my loved one to a higher level?",
              "How much have rates gone up in each of the last few years? How much notice do you give before an increase?",
              "Do you accept Medicaid, now or if my loved one runs out of money later?",
              "What reasons could lead you to ask a resident to move out? How much notice do you give?",
              "What happens to the monthly fee during a hospital stay?",
              "Can I take a copy of the contract home to read before we decide?",
            ],
          },
          {
            p: "Get the answers to money questions in writing. Then read our guide on [reading a residency agreement](/resources/reading-a-residency-agreement) before anyone signs.",
          },
        ],
      },
      {
        id: "what-to-observe",
        heading: "What to watch for while you’re there",
        blocks: [
          {
            p: "Some of the most useful information isn’t in any brochure. Keep your eyes open as you walk.",
          },
          {
            checklist: [
              "Do staff greet residents by name and speak to them kindly?",
              "Do residents look clean, dressed and comfortable?",
              "Is the activity on the calendar actually happening right now?",
              "Are residents out of their rooms and engaged, or mostly sitting alone?",
              "Does the place smell clean?",
              "Are call lights or alarms going unanswered?",
              "Are hallways clear, well lit and easy to get around with a walker?",
              "Is there a safe outdoor space residents can use?",
            ],
          },
          {
            tip: "Go back without an appointment, at a different time, such as a weekend or early evening. That’s when you see normal staffing and routines.",
          },
          {
            p: "If you can, talk to a resident or family member in the lobby. Ask what they like and what they’d change. Your state’s long-term care ombudsman program helps residents and families with concerns about care. Find yours through the [Eldercare Locator](https://eldercare.acl.gov/).",
          },
        ],
      },
      {
        id: "after-the-tour",
        heading: "After the tour",
        blocks: [
          {
            p: "Sit in the car for five minutes before you drive off. Write down your answers, your impressions and anything that bothered you. Note the name of the person you spoke with, so you can follow up.",
          },
          {
            p: "Ask your loved one how they felt there. Did they like the people? Could they picture their things in the apartment? Their comfort counts, even if the decision is hard for them to make.",
          },
          {
            p: "Then call or email with any questions you didn’t get answered. A community that answers clearly and quickly now is more likely to communicate well later. When you’ve seen a few places, use our guide to [comparing communities side by side](/resources/comparing-communities-side-by-side).",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Alzheimer’s Association: Long-term care (questions to ask)",
        url: "https://www.alz.org/help-support/caregiving/care-options/long-term-care",
      },
      {
        label: "National Institute on Aging: Long-term care facilities",
        url: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
      },
      {
        label: "Medicare: Health inspections for nursing homes",
        url: "https://www.medicare.gov/care-compare/resources/nursing-home/health-inspections",
      },
      {
        label: "ACL: Long-Term Care Ombudsman Program",
        url: "https://acl.gov/programs/Protecting-Rights-and-Preventing-Abuse/Long-term-Care-Ombudsman-Program",
      },
      {
        label: "Eldercare Locator",
        url: "https://eldercare.acl.gov/",
      },
    ],
  },
  {
    slug: "independent-assisted-or-memory-care",
    title: "Independent, assisted or memory care?",
    summary:
      "How to match your loved one’s needs to the right level of care, from help at home to independent living, assisted living, memory care and nursing homes, with a simple self-check.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "The right level of care depends on three things: help with daily tasks, safety, and memory or thinking.",
      "Independent living offers housing and community, not hands-on care. Assisted living adds daily help. Memory care adds dementia-trained staff and a secure setting. Nursing homes add round-the-clock nursing.",
      "Medicare does not pay for assisted living or long-term custodial care. Most families pay privately, and Medicaid may help depending on the state and eligibility.",
      "Ask a doctor for an assessment. Needs change, so plan for the next step too.",
    ],
    sections: [
      {
        id: "three-questions",
        heading: "Start with three questions",
        blocks: [
          {
            p: "Most families start by looking at buildings. It works better to start with the person. Three questions do most of the sorting.",
          },
          {
            ol: [
              "How much help does your loved one need with everyday tasks like bathing, dressing, using the toilet, eating, taking medicines and getting around?",
              "Are they safe when they’re alone? Think about falls, wandering, leaving the stove on and getting help in an emergency.",
              "How are their memory, thinking and judgment? Are they making safe choices about money, driving and medicines?",
            ],
          },
          {
            p: "Doctors and care staff call the first group “activities of daily living.” The National Institute on Aging lists bathing, dressing, grooming, using the toilet, eating and moving around, such as getting out of bed and into a chair. Help with these tasks is the core of most long-term care.",
          },
        ],
      },
      {
        id: "the-options",
        heading: "What each level of care offers",
        blocks: [
          {
            p: "[In-home care](/in-home-care) brings help to your loved one’s own home. It can be a few hours a week or many hours a day. It works well when someone mostly wants to stay put and needs help with specific tasks. It gets harder and costlier when someone needs supervision around the clock.",
          },
          {
            p: "[Independent living](/independent-living) is housing for older adults who can still manage on their own. It often includes meals, housekeeping, transportation and social activities. It usually does not include hands-on personal care, though residents may be able to hire home care.",
          },
          {
            p: "[Assisted living](/assisted-living) is for people who need daily help, but less than a nursing home provides. Residents usually have their own apartment or room. According to the National Institute on Aging, services can include up to three meals a day, help with personal care and medicines, housekeeping, laundry, 24-hour supervision and activities. Rules and services vary by state and by community.",
          },
          {
            p: "[Memory care](/memory-care) is for people living with Alzheimer’s or another dementia. It may be a separate unit inside an assisted living community or nursing home. It usually has a secure setting, staff with dementia training and structured daily activities.",
          },
          {
            p: "[Nursing homes](/nursing-homes) provide nursing care and 24-hour supervision, along with meals, help with daily tasks and therapy services. They focus more on medical care than assisted living does. Some people go to a nursing home for short-term rehab after a hospital stay, while others live there long term.",
          },
          {
            p: "[Continuing care communities](/continuing-care) offer independent living, assisted living and nursing care on one campus, so a resident can move between levels as needs change. Most charge an entrance fee plus a monthly fee.",
          },
          {
            p: "You may also hear about board and care homes, sometimes called residential care homes or group homes. The National Institute on Aging describes them as small homes, usually with 20 or fewer residents, that provide personal care, meals and staff around the clock. Nursing and medical care usually aren’t provided there.",
          },
          {
            p: "Names and rules vary by state. One state’s “assisted living” may look a lot like another state’s “residential care.” Focus on what each place actually does rather than its label.",
          },
        ],
      },
      {
        id: "self-check",
        heading: "A simple self-check",
        blocks: [
          {
            p: "This isn’t a medical test. It’s a starting point for a conversation with your family and your loved one’s doctor. Check the statements that are true most of the time.",
          },
          {
            checklist: [
              "Manages bathing, dressing and the toilet alone",
              "Takes the right medicines at the right times without reminders",
              "Cooks or gets meals and eats regularly",
              "Gets around safely, with or without a cane or walker",
              "Has not had a fall in the past few months",
              "Can call for help in an emergency",
              "Remembers recent events and conversations",
              "Doesn’t get lost in familiar places",
              "Makes safe choices about money, strangers and driving",
              "Is safe alone overnight",
            ],
          },
          {
            ul: [
              "If almost everything is checked and the main goals are less housework and more company, look at independent living or some help at home.",
              "If daily tasks or medicines are a struggle but memory is mostly fine, look at assisted living or regular in-home care.",
              "If memory, getting lost or safety alone are the main concerns, look at memory care.",
              "If your loved one needs skilled nursing every day, is bedbound, or has complex medical needs, look at a nursing home.",
            ],
          },
          {
            tip: "Plan for where things are heading, not only where they are today. If memory is slipping, ask whether an assisted living community also has memory care, so a later move is shorter.",
          },
        ],
      },
      {
        id: "paying",
        heading: "How the levels are paid for",
        blocks: [
          {
            p: "Cost often shapes the choice. The National Institute on Aging says most people pay the full cost of assisted living themselves, and Medicare does not pay for it. Medicaid may cover some assisted living services, depending on the state and whether the person qualifies. Medicare generally doesn’t cover long-term nursing home stays, though Medicaid may for people who are eligible. Some long-term care insurance policies help too.",
          },
          {
            p: "For more detail, read [Does Medicare cover senior living?](/resources/does-medicare-cover-senior-living) and [Understanding the costs of senior living](/resources/understanding-the-costs-of-senior-living). Our [cost estimator](/cost-estimator) gives a rough estimate for your area, but get real prices from each community.",
          },
        ],
      },
      {
        id: "next-steps",
        heading: "Next steps",
        blocks: [
          {
            ol: [
              "Talk with your loved one. Include them in the decision as much as they’re able.",
              "Ask their doctor for an exam and an honest view of what care they need now and may need soon.",
              "If memory is a concern, ask the doctor about a cognitive evaluation. Our guide to [early signs of dementia](/resources/early-signs-of-dementia) can help you describe what you’ve seen.",
              "Search for options near you by [ZIP code](/search) and save the ones you like.",
              "Tour your top choices with our [list of tour questions](/resources/questions-to-ask-on-a-senior-living-tour).",
            ],
          },
          {
            p: "If you’re not sure where to start, a [free care advisor](/request?type=advice) can talk it through with you. You can also read [Assisted living vs. memory care](/resources/assisted-living-vs-memory-care-whats-the-difference) for a closer look at those two options.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "National Institute on Aging: Long-term care facilities",
        url: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
      },
      {
        label: "National Institute on Aging: Does an older adult in your life need help?",
        url: "https://www.nia.nih.gov/health/caregiving/does-older-adult-your-life-need-help",
      },
      {
        label: "Alzheimer’s Association: Long-term care",
        url: "https://www.alz.org/help-support/caregiving/care-options/long-term-care",
      },
    ],
  },
  {
    slug: "reading-a-residency-agreement",
    title: "Reading a residency agreement",
    summary:
      "What to look for in a senior living or nursing home contract before you sign: fees, care-level increases, move-out rules, refunds, arbitration and who is responsible for paying.",
    readMinutes: 5,
    checked: "2026-12",
    takeaways: [
      "Take the contract home and read every page before signing. Ask for anything a salesperson promised to be written in.",
      "Look closely at how care levels are assessed and priced, how much rates can rise, and what can trigger a move-out.",
      "You can usually decline or negotiate an arbitration clause. Federal rules bar nursing homes that take Medicare or Medicaid from requiring one as a condition of admission.",
      "Nursing homes that take Medicare or Medicaid can’t require a third party to guarantee payment. Be careful signing as a “responsible party.”",
      "Have an elder law attorney review the agreement, especially if large fees or Medicaid planning are involved.",
    ],
    sections: [
      {
        id: "before-you-read",
        heading: "Before you start reading",
        blocks: [
          {
            p: "Residency agreements are long, and they’re written by the community’s lawyers. They often arrive on a busy move-in day with a pen attached. Ask for a copy days ahead, so you can read it calmly at home.",
          },
          {
            p: "Assisted living contracts are shaped mostly by state law, and those laws vary a lot. Nursing homes that take Medicare or Medicaid also follow federal rules. So the same clause can be fine in one place and not allowed in another. That’s one reason a review by someone who knows your state’s rules is worth it.",
          },
          {
            p: "Keep a list of everything you were told on tours. If something matters to you, such as a promised room, a rate lock or a pet, ask for it in writing as part of the agreement.",
          },
        ],
      },
      {
        id: "fees-and-increases",
        heading: "Fees, care levels and increases",
        blocks: [
          {
            p: "Find every fee in the contract and write them in one place. Look for these:",
          },
          {
            checklist: [
              "The base monthly rate and exactly what it includes",
              "Any entrance fee, community fee or deposit, and whether any part is refundable",
              "How care is priced: by level, by point system, or by each service",
              "Who does the care assessment, how often, and whether you get a copy",
              "How much notice you get before the care level or price changes",
              "How often the base rate can go up, and how much notice you get",
              "Charges for extras like medication management, incontinence care, escorts, transportation or laundry",
              "What you owe during a hospital stay or time away",
            ],
          },
          {
            p: "Care-level changes are where costs often grow fastest. Ask what would move your loved one up a level, and whether you can see the assessment and talk about it before the new price starts.",
          },
        ],
      },
      {
        id: "moving-out",
        heading: "Move-out, discharge and notice",
        blocks: [
          {
            p: "Every agreement lists reasons the community can ask a resident to leave. Read this part twice. Common reasons include care needs the community can’t meet, behavior that puts others at risk, and unpaid bills.",
          },
          {
            p: "Nursing homes that take Medicare or Medicaid follow federal rules here. They may transfer or discharge a resident only for certain reasons, such as needs the facility can’t meet, improved health, danger to the safety or health of others, nonpayment after reasonable notice, or the facility closing. In most cases they must give written notice at least 30 days ahead, with appeal rights. The notice can be shorter in some situations, such as urgent medical needs or danger to others.",
          },
          {
            p: "Assisted living notice periods and appeal rights are set by each state and by the contract. Ask:",
          },
          {
            checklist: [
              "What exactly would lead you to ask my loved one to move?",
              "How much written notice will you give?",
              "Can we appeal or meet to discuss it?",
              "Will you help find a new place?",
              "If my loved one runs out of money, can they stay and use Medicaid?",
            ],
          },
          {
            p: "If you face a discharge you think is unfair, call your state’s long-term care ombudsman. You can find the program through the [Eldercare Locator](https://eldercare.acl.gov/).",
          },
        ],
      },
      {
        id: "refunds",
        heading: "Refunds and leaving on your own",
        blocks: [
          {
            p: "Find out how much notice you must give if your loved one moves out or passes away, and what you’ll still owe. Some agreements charge rent for a set period after a move-out or death, or until the room is cleared.",
          },
          {
            checklist: [
              "How many days’ notice must we give to leave?",
              "Is any part of the entrance or community fee refunded? On what schedule?",
              "How quickly are refunds paid, and to whom?",
              "What happens to prepaid rent if my loved one dies or moves to a hospital or nursing home?",
            ],
          },
        ],
      },
      {
        id: "arbitration",
        heading: "Arbitration clauses",
        blocks: [
          {
            p: "Many agreements include a binding arbitration clause. If you sign it, disputes, including claims about poor care, go to a private arbitrator instead of a court. You give up the right to a jury trial.",
          },
          {
            p: "Under federal rules, a nursing home that takes Medicare or Medicaid can’t require a resident or their representative to sign an arbitration agreement as a condition of admission or to keep receiving care. The agreement must say so, must give you 30 calendar days after signing to cancel it, and can’t stop anyone from talking to state inspectors or the ombudsman.",
          },
          {
            p: "Assisted living communities aren’t covered by that federal rule, and state laws vary. Even so, you can often ask to strike the clause or sign the contract without it. Ask before you sign. If the arbitration agreement is a separate form, you may be able to simply leave it unsigned.",
          },
          {
            tip: "Never sign an arbitration agreement just because it’s in the stack of move-in papers. Ask whether it’s required, and get the answer in writing.",
          },
        ],
      },
      {
        id: "who-signs",
        heading: "Who signs, and as what",
        blocks: [
          {
            p: "Pay close attention to the signature page. If you sign as a “responsible party” or “guarantor,” you may be agreeing to pay the bill yourself if your loved one can’t.",
          },
          {
            p: "Federal rules say a nursing home that takes Medicare or Medicaid can’t request or require a third-party guarantee of payment as a condition of admission or continued stay. It may ask someone who has legal access to the resident’s money to sign, so they will pay from the resident’s funds, without becoming personally liable. The Consumer Financial Protection Bureau warns families to watch for words like “responsible party” and “joint and several liability,” and says you can refuse to sign a contract that tries to make you personally responsible for the bill.",
          },
          {
            p: "If you hold power of attorney, sign in that role, for example “Jane Smith, as agent for Mary Smith,” and only if the form makes clear you aren’t taking on the debt. Assisted living rules on guarantees vary by state, so ask a lawyer if you’re unsure.",
          },
        ],
      },
      {
        id: "get-it-reviewed",
        heading: "Get it reviewed",
        blocks: [
          {
            p: "This guide is general information, not legal advice. An elder law attorney can review the agreement, explain your state’s rules and suggest changes. That’s especially worth it when there’s a large entrance fee, a continuing care contract, or a plan to rely on Medicaid later. Your state’s long-term care ombudsman can also explain residents’ rights for free.",
          },
          {
            p: "For help planning the costs, see [Budgeting for senior living](/resources/budgeting-for-senior-living). To weigh one community’s terms against another’s, see [Comparing communities side by side](/resources/comparing-communities-side-by-side).",
          },
        ],
      },
    ],
    sources: [
      {
        label: "eCFR: 42 CFR 483.70 (binding arbitration agreements, paragraph (m))",
        url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-B/section-483.70",
      },
      {
        label: "eCFR: 42 CFR 483.15 (admission, transfer and discharge rights)",
        url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-B/section-483.15",
      },
      {
        label: "CFPB: Know your rights, caregivers and nursing home debt",
        url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/resources-for-older-adults/know-your-rights-caregivers-and-nursing-home-debt",
      },
      {
        label: "ACL: Long-Term Care Ombudsman Program",
        url: "https://acl.gov/programs/Protecting-Rights-and-Preventing-Abuse/Long-term-Care-Ombudsman-Program",
      },
    ],
  },
  {
    slug: "comparing-communities-side-by-side",
    title: "Comparing communities side by side",
    summary:
      "A simple scorecard for comparing senior living communities on care, cost, safety and feel, and where to find official inspection records before you choose.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Decide what matters most before you tour, then score every community on the same list.",
      "Compare the total monthly cost at your loved one’s care level, not the starting price.",
      "Check official records: state licensing and inspection reports for assisted living, and Medicare Care Compare for nursing homes.",
      "Use your saved list to keep notes and see your top choices in one table.",
    ],
    sections: [
      {
        id: "why-a-scorecard",
        heading: "Why a scorecard helps",
        blocks: [
          {
            p: "After a few tours, communities start to blend together. One had the nice dining room. One had the friendly nurse. One was cheaper, maybe. A scorecard keeps you honest. You rate each place on the same things, right after you visit, while it’s fresh.",
          },
          {
            p: "It also helps when you’re deciding with siblings or a parent. Everyone can see the same notes, and the talk stays on facts instead of first impressions.",
          },
        ],
      },
      {
        id: "set-priorities",
        heading: "Pick your must-haves first",
        blocks: [
          {
            p: "Before you tour, sit down with your loved one and list what matters most. Split it into two groups.",
          },
          {
            ul: [
              "Must-haves are deal-breakers. Examples: memory care on site, accepts Medicaid later, within 20 minutes of a daughter, allows a cat.",
              "Nice-to-haves help break a tie. Examples: a garden, a chapel, a larger apartment, a bus to the shops.",
            ],
          },
          {
            p: "Cross off any community that misses a must-have. That saves you tours and keeps the list short.",
          },
        ],
      },
      {
        id: "what-to-compare",
        heading: "What to compare",
        blocks: [
          {
            p: "Score each item from 1 to 5 right after the visit. Add a note about why. Your notes will matter more than the numbers later.",
          },
          {
            checklist: [
              "Care: can they meet your loved one’s needs today, and as needs grow?",
              "Staff: did staff seem kind, unhurried and stable? Is a nurse on site?",
              "Safety: call system, fall response, secure doors, emergency plans",
              "Inspection record: recent findings and how they were fixed",
              "Total monthly cost at your loved one’s care level, plus one-time fees",
              "Rate increases: how much and how often in recent years",
              "Contract terms: move-out reasons, notice period, refunds, arbitration",
              "Medicaid: accepted now, later, or not at all",
              "Food: did the meal taste good? Can they handle special diets?",
              "Activities: was the posted activity happening? Anything your loved one would enjoy?",
              "Location: distance for family visits, and for doctors",
              "Apartment: size, light, bathroom safety, room for familiar things",
              "Gut feeling: could you picture your loved one here?",
            ],
          },
          {
            tip: "Compare like with like. Ask each community for its full monthly price at the same care level, in writing. A low base rate can turn into a high bill once care fees are added.",
          },
        ],
      },
      {
        id: "inspection-records",
        heading: "Check the official records",
        blocks: [
          {
            p: "For assisted living, the state does the licensing and inspections. Rules, inspection schedules and how reports are posted differ by state. Many states post reports online through their health or social services department. You can also ask the community to show you its most recent inspection report. Our [assisted living](/assisted-living) profiles show state license information.",
          },
          {
            p: "For nursing homes that take Medicare or Medicaid, use [Medicare’s Care Compare](https://www.medicare.gov/care-compare/). Each nursing home gets an overall rating of 1 to 5 stars, based on health inspections, staffing and quality measures. You can also read the details behind each one, including inspection findings. Our [nursing home](/nursing-homes) profiles show these Medicare star ratings, staffing and inspection results.",
          },
          {
            p: "Star ratings and inspection results don’t exist for every type of community. Independent living usually isn’t licensed as a care setting at all, so you’ll rely more on your own visits, references and the contract.",
          },
          {
            p: "A star rating is a starting point. Read the actual findings. Look at how serious they were, whether the same problem came up again, and whether it was fixed. Ask the administrator about anything that worries you.",
          },
          {
            p: "Your state’s long-term care ombudsman program helps residents of nursing homes, assisted living and board and care homes. It may be able to tell you what kinds of concerns come up and how to look up complaint information. Find your program through the [Eldercare Locator](https://eldercare.acl.gov/).",
          },
        ],
      },
      {
        id: "red-flags",
        heading: "Red flags to weigh",
        blocks: [
          {
            p: "Some things should count more than a nicer lobby or a bigger apartment. If you see any of these, ask about them directly, and think hard before moving forward.",
          },
          {
            ul: [
              "Pressure to sign or pay a deposit the same day",
              "Vague answers about staffing, care fees or rate increases",
              "Refusing to give you a copy of the contract to take home",
              "Serious or repeated problems in recent inspection reports",
              "Staff who seem rushed, or who talk over residents",
              "Call lights or alarms going unanswered while you’re there",
              "A memory care unit that feels empty of activity or staff",
              "Very different answers from the sales staff and the nurse",
            ],
          },
          {
            p: "No place is perfect. A community that admits a past problem and explains how it was fixed can be a better bet than one that says it’s never had any.",
          },
        ],
      },
      {
        id: "making-the-call",
        heading: "Making the call",
        blocks: [
          {
            p: "When the scores are in, add them up, but don’t let the total decide for you. A place that scored a little lower overall may still be the right fit if it does best on the things that matter most, like care and staff.",
          },
          {
            p: "One way to handle this is to count your top three priorities twice. For example, if care, safety and cost matter most, double those scores before you add everything up. Talk it through with your loved one and anyone else helping decide. Then trust what you saw with your own eyes.",
          },
        ],
      },
      {
        id: "use-saved-list",
        heading: "Use your saved list",
        blocks: [
          {
            p: "As you search, tap save on any community you’re thinking about. Your [saved list](/saved) puts your choices in a side-by-side table, so you can see care types, prices and ratings in one view. Keep your scorecard notes next to it.",
          },
          {
            ol: [
              "Search by [ZIP code](/search) or look up a community [by name](/search/name).",
              "Save every place worth a closer look.",
              "Tour your top three to five, using our [tour questions](/resources/questions-to-ask-on-a-senior-living-tour).",
              "Score each one the same day.",
              "Open your saved list and compare.",
              "Read the contract from your top choice with our guide to [reading a residency agreement](/resources/reading-a-residency-agreement).",
            ],
          },
          {
            p: "If two places come out close, go back to the one you’re leaning toward for a second, unplanned visit at a different time of day. If you’d like help narrowing it down, a [free care advisor](/request?type=advice) can walk you through it.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Medicare: Overall star rating for nursing homes",
        url: "https://www.medicare.gov/care-compare/resources/nursing-home/overall-star-rating",
      },
      {
        label: "Medicare: Health inspections for nursing homes",
        url: "https://www.medicare.gov/care-compare/resources/nursing-home/health-inspections",
      },
      {
        label: "Medicare: Staffing for nursing homes",
        url: "https://www.medicare.gov/care-compare/resources/nursing-home/staffing",
      },
      {
        label: "ACL: Long-Term Care Ombudsman Program",
        url: "https://acl.gov/programs/Protecting-Rights-and-Preventing-Abuse/Long-term-Care-Ombudsman-Program",
      },
      {
        label: "National Institute on Aging: Long-term care facilities",
        url: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
      },
    ],
  },
  {
    slug: "assisted-living-vs-memory-care-whats-the-difference",
    title: "Assisted living vs. memory care: what’s the difference?",
    summary:
      "How assisted living and memory care differ in staff training, security, daily programs and cost, and signs it may be time to move from one to the other.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Assisted living helps with daily tasks. Memory care is built for people living with dementia, with trained staff, structured days and a secure setting.",
      "Memory care often sits inside an assisted living community or nursing home. Rules and names vary by state, so ask exactly what is offered.",
      "Memory care usually costs more. Ask for the full monthly price and what’s included.",
      "Common reasons to move include wandering, unsafe behavior, needing constant supervision, or a caregiver who can’t keep up.",
    ],
    sections: [
      {
        id: "the-short-answer",
        heading: "The short answer",
        blocks: [
          {
            p: "[Assisted living](/assisted-living) is for people who need some daily help, such as with bathing, dressing or medicines, but can mostly direct their own day. [Memory care](/memory-care) is for people living with Alzheimer’s or another dementia who need more structure, supervision and a safe place to move around.",
          },
          {
            p: "The Alzheimer’s Association notes that memory care, also called a special care unit, can take many forms. It may be a floor or wing inside an assisted living community or nursing home. Some units are locked or secured and some aren’t. Assisted living isn’t regulated by the federal government, and definitions differ from state to state. Not every assisted living community offers dementia-specific services, so always ask.",
          },
        ],
      },
      {
        id: "staffing",
        heading: "Staff and training",
        blocks: [
          {
            p: "In memory care, staff should be trained to work with people who have dementia. That means knowing how to calm someone who is upset, help with bathing without a struggle, and notice pain or illness in someone who can’t easily explain it.",
          },
          {
            p: "Training rules vary by state. Don’t assume. Ask each community:",
          },
          {
            checklist: [
              "Is dementia training required for all care staff? How many hours, and what topics?",
              "Is there ongoing training, or only at hire?",
              "How many staff work in the memory care unit on each shift, including overnight?",
              "Is a nurse on site, and when?",
              "How do staff handle agitation, wandering or refusing care?",
              "How long have most staff worked here?",
            ],
          },
        ],
      },
      {
        id: "environment",
        heading: "A safer setting",
        blocks: [
          {
            p: "Many memory care units have secured doors or alarms so residents can’t leave without someone knowing. Good units also make it easy to get around. Look for simple layouts, clear signs, good lighting and safe indoor and outdoor spaces where residents can walk freely.",
          },
          {
            p: "During a tour, notice whether residents seem calm and free to move, and whether the space feels homelike. A unit can be secure without feeling like a locked ward.",
          },
          {
            p: "Also check the basics the Alzheimer’s Association suggests looking for. Is the space free of unpleasant odors? Are indoor and outdoor areas monitored? Is there a private place for family visits? Can residents bring familiar things, like photos, bedding or a favorite chair? Familiar objects can help a person with dementia feel more at home.",
          },
        ],
      },
      {
        id: "programming",
        heading: "Daily life and activities",
        blocks: [
          {
            p: "Assisted living activities are often a calendar of classes, outings and events that residents choose from. Memory care tends to build more structure into the day, with smaller groups and activities matched to what each person can still enjoy, such as music, simple chores, walks or familiar hobbies.",
          },
          {
            p: "Good memory care also keeps residents involved in daily life where they can be, like folding laundry, setting tables or watering plants. Ask to see the memory care activity schedule, not the main building’s. Then check whether the activity listed for that hour is really happening. Ask if there are quiet rooms and activities in the evening and on weekends.",
          },
        ],
      },
      {
        id: "cost",
        heading: "How costs differ",
        blocks: [
          {
            p: "Memory care usually costs more than standard assisted living, because it needs more staff and more training. Some communities charge one all-inclusive rate. Others charge a base rate plus care fees that rise with need.",
          },
          {
            p: "Medicare does not pay for assisted living or memory care room and board. Most families pay privately. Medicaid may help with some services, depending on the state and eligibility, and some long-term care insurance policies cover part of the cost. Ask each community whether it accepts Medicaid and what happens if savings run out.",
          },
          {
            p: "Read [Understanding the costs of senior living](/resources/understanding-the-costs-of-senior-living) and try our [cost estimator](/cost-estimator) for a rough idea. It’s an estimate only, so confirm prices with each community.",
          },
        ],
      },
      {
        id: "policies",
        heading: "Policies worth asking about",
        blocks: [
          {
            p: "Dementia changes over time, so the rules about what happens next matter a lot. The Alzheimer’s Association suggests asking about family involvement, discharge policies and whether residents can stay as their needs grow. Useful questions include:",
          },
          {
            checklist: [
              "Are families included in care planning? How often are care plan meetings held?",
              "How will you tell us about changes in my loved one’s condition?",
              "What changes in behavior or health would mean they have to leave?",
              "Can residents stay in the same unit, or even the same room, as the disease progresses?",
              "Is hospice care available here if it’s needed later?",
              "Will someone go with my loved one to the emergency room?",
              "Are residents whose main diagnosis is a psychiatric illness on the same unit as residents with dementia?",
            ],
          },
          {
            p: "Some states require communities with a special care unit to give families a written disclosure about their dementia services. Ask whether your state has one, and ask to see it. Before signing, read our guide to [reading a residency agreement](/resources/reading-a-residency-agreement).",
          },
        ],
      },
      {
        id: "when-to-move",
        heading: "When it may be time for memory care",
        blocks: [
          {
            p: "There’s no single moment. These are common signs that assisted living or home care may no longer be enough:",
          },
          {
            ul: [
              "Wandering, or trying to leave and getting lost",
              "Needing supervision most of the day, not just help with tasks",
              "Becoming unsafe with the stove, medicines, doors or strangers",
              "Growing confusion, agitation or fear that staff can’t manage",
              "Frequent calls from assisted living staff about behavior or safety",
              "A family caregiver who is exhausted, or whose own health is slipping",
            ],
          },
          {
            p: "The Alzheimer’s Association notes that in the middle stages of Alzheimer’s, many people need supervision around the clock to stay safe. Talk with your loved one’s doctor about what you’re seeing. If they live in assisted living, ask for a care conference with the staff.",
          },
          {
            tip: "If dementia has been diagnosed, look for an assisted living community that also has memory care. A later move within the same campus is usually easier on everyone.",
          },
          {
            p: "For more, read [How to choose a memory care community](/resources/how-to-choose-a-memory-care-community) and [Visiting a loved one with dementia](/resources/visiting-a-loved-one-with-dementia).",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Alzheimer’s Association: Long-term care",
        url: "https://www.alz.org/help-support/caregiving/care-options/long-term-care",
      },
      {
        label: "Alzheimer’s Association: Choosing a residential care community",
        url: "https://www.alz.org/getmedia/2f238875-3f5d-447e-adcc-dd9fc07f828b/alzheimers-dementia-choosing-residential-care-ts.pdf",
      },
      {
        label: "National Institute on Aging: Long-term care facilities",
        url: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
      },
    ],
  },
  {
    slug: "signs-it-may-be-time-for-more-support-at-home",
    title: "Signs it may be time for more support at home",
    summary:
      "Physical, memory, home, money and social changes that suggest a parent or spouse needs more help, and practical next steps, starting with a visit to the doctor.",
    readMinutes: 4,
    checked: "2026-12",
    takeaways: [
      "Signs often show up slowly. A longer visit tells you more than a phone call.",
      "Look at health, memory, the home, money and social life. One sign alone may have a simple fix. Several together usually mean it’s time to act.",
      "Start with a calm, specific conversation, and a visit to the doctor.",
      "More support can mean help at home, not only a move. Match the help to the need.",
    ],
    sections: [
      {
        id: "why-it-is-hard-to-tell",
        heading: "Why it can be hard to tell",
        blocks: [
          {
            p: "Many older adults don’t want to worry their family, so they say everything is fine. On a short call they may sound like themselves. The National Institute on Aging points out that a phone call, email or text often isn’t the best way to tell whether someone needs help. Problems tend to show up over a longer visit, in the kitchen, the mail pile and the medicine cabinet.",
          },
          {
            p: "If you can, plan a visit of a few days rather than a few hours. Share meals, ride along on errands and spend time in the house. Notice how your loved one handles a normal day, not a special occasion.",
          },
          {
            p: "If you live far away, ask a neighbor, friend or local relative who sees your loved one often to let you know about changes, with your loved one’s permission. You can also share what you’ve noticed with their doctor’s office.",
          },
          {
            p: "Keep a simple log with dates: a fall, a missed bill, a confusing phone call. A written record helps you spot patterns and gives the doctor clear examples instead of a general worry.",
          },
        ],
      },
      {
        id: "physical-signs",
        heading: "Physical and health signs",
        blocks: [
          {
            p: "Changes in health and daily care are often the first things family members notice. Look for patterns, not one bad day.",
          },
          {
            checklist: [
              "Weight loss or gain you can see",
              "Wearing the same clothes, or skipping baths",
              "Clothes that don’t suit the weather",
              "Falls, bruises, or new trouble walking or getting up from a chair",
              "Missed or doubled medicines, or old prescriptions not refilled",
              "Missed doctor visits",
              "New dents or scrapes on the car",
            ],
          },
        ],
      },
      {
        id: "memory-and-mood",
        heading: "Memory, thinking and mood",
        blocks: [
          {
            p: "Some forgetfulness is a normal part of aging. More serious memory problems, changes in thinking or personality, or poor decisions may point to a condition that needs a doctor’s attention.",
          },
          {
            checklist: [
              "Repeating the same questions or stories in one visit",
              "Getting lost in a familiar place",
              "Trouble following a recipe, a TV plot or a conversation",
              "Unusual choices, like falling for scams or giving away money",
              "Pulling back from friends or hobbies",
              "Seeming sad, worried or flat for weeks at a time",
            ],
          },
          {
            p: "Depression in older adults is sometimes mistaken for normal aging. Someone may brighten up for a short visit and hide how they feel. If your loved one says they feel hopeless or talks about not wanting to live, get help right away. Call or text 988, the Suicide & Crisis Lifeline.",
          },
          {
            p: "Our guide to [early signs of dementia](/resources/early-signs-of-dementia) goes into more detail.",
          },
        ],
      },
      {
        id: "home-money-social",
        heading: "The home, money and social life",
        blocks: [
          {
            p: "Look around the house during your visit. Small things add up. Open the fridge, glance at the mail and walk through each room. You aren’t snooping. You’re looking for the places where daily life has gotten harder.",
          },
          {
            checklist: [
              "Little fresh food, or spoiled food in the fridge",
              "Burned pots, or the stove left on",
              "Clutter, dirty dishes or laundry piling up where it never used to",
              "Unopened mail, unpaid bills, late notices or shutoff warnings",
              "Odd charges, new “friends” asking for money, or lots of mail from contests and charities",
              "Pets or plants that aren’t being cared for",
              "Rarely leaving the house, or no longer driving and no other way to get around",
              "Long stretches with no visitors or calls",
            ],
          },
        ],
      },
      {
        id: "signs-in-you",
        heading: "Signs in you, the caregiver",
        blocks: [
          {
            p: "Sometimes the clearest signs aren’t in your loved one. They’re in the person doing the caring. If you’re a spouse or adult child providing help now, be honest with yourself about how it’s going.",
          },
          {
            p: "The Alzheimer’s Association suggests caregivers ask questions like these:",
          },
          {
            checklist: [
              "Is my loved one becoming unsafe at home, even with my help?",
              "Is my own health, or theirs, at risk?",
              "Are their care needs beyond what I can physically do?",
              "Am I becoming stressed, irritable or impatient most days?",
              "Am I letting my work, my family or my own health slide?",
            ],
          },
          {
            p: "Answering yes doesn’t mean you’ve failed. It means the job has grown bigger than one person. Read [Caring for the caregiver](/resources/caring-for-the-caregiver) for ways to get support.",
          },
        ],
      },
      {
        id: "what-to-do-next",
        heading: "What to do next",
        blocks: [
          {
            p: "One sign may have a simple fix, like new glasses or grocery delivery. Several signs together usually mean it’s time to make a plan. If there’s an immediate danger, such as a serious fall, a fire risk or someone wandering outside at night, deal with the safety problem first and plan after.",
          },
          {
            ol: [
              "Talk with your loved one. Name what you saw without blame. For example: “Mom, there isn’t much food in the house. Is it hard to get to the store?” Then ask what kind of help they’d want.",
              "Suggest a visit to the doctor. Offer to make the appointment, drive and come along. Write down what you’ve noticed ahead of time so you don’t forget.",
              "Ask the doctor about a full check of medicines, hearing, vision, mood and memory.",
              "Start with the help your loved one is most willing to accept, like meal delivery, rides, a cleaning service or a few hours of [in-home care](/in-home-care).",
              "Contact your local Area Agency on Aging through the [Eldercare Locator](https://eldercare.acl.gov/) or by calling 800-677-1116. They can point you to local services.",
              "Share the load. See our guide to [sharing care among siblings](/resources/sharing-care-among-siblings).",
              "Check in again in a few weeks. See whether the new help is working, and adjust if it isn’t.",
            ],
          },
          {
            tip: "Plan before a crisis. A fall or hospital stay can force a quick decision. Learning your options now gives your loved one more say.",
          },
          {
            p: "If help at home isn’t enough, read [Independent, assisted or memory care?](/resources/independent-assisted-or-memory-care) and [How to talk with a parent about senior living](/resources/how-to-talk-with-a-parent-about-senior-living). If you need a break yourself, [respite care](/respite-care) can help. A [free care advisor](/request?type=advice) can also help you sort out what comes next.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "National Institute on Aging: Does an older adult in your life need help?",
        url: "https://www.nia.nih.gov/health/caregiving/does-older-adult-your-life-need-help",
      },
      {
        label: "National Institute on Aging: Long-term care facilities",
        url: "https://www.nia.nih.gov/health/assisted-living-and-nursing-homes/long-term-care-facilities-assisted-living-nursing-homes",
      },
      {
        label: "Eldercare Locator",
        url: "https://eldercare.acl.gov/",
      },
      {
        label: "Alzheimer’s Association: Long-term care",
        url: "https://www.alz.org/help-support/caregiving/care-options/long-term-care",
      },
    ],
  },
];
