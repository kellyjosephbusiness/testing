import type { Guide } from "./types";

export const guides: Guide[] = [
  // ─────────────────────────────────────────────────────────────
  {
    slug: "caring-for-the-caregiver",
    title: "Caring for the caregiver",
    summary:
      "Caring for a parent or spouse can wear you down slowly. Here is how to spot burnout early, where to find real help, and how to protect your health and your job.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Burnout builds slowly. Watch for poor sleep, short temper, getting sick more often and dropping things you used to enjoy.",
      "Your local Area Agency on Aging can connect you with caregiver support, including counseling, support groups, training and respite. Find yours through the Eldercare Locator.",
      "Tell your own doctor you are a caregiver. They can check on your health and point you to local help.",
      "The Family and Medical Leave Act may give you unpaid, job-protected leave to care for a parent or spouse, if you and your employer qualify.",
    ],
    sections: [
      {
        id: "signs",
        heading: "Signs you are running on empty",
        blocks: [
          {
            p: "Most caregivers don’t notice burnout until it is well along. You get used to being tired. You stop calling friends because there is no time. Small things start to feel huge. None of this means you are failing. It means you are carrying a lot, often alone.",
          },
          { p: "Look for these signs in yourself:" },
          {
            ul: [
              "You feel tired even after a full night’s sleep, or you can’t sleep at all.",
              "You snap at your parent, your partner or your kids more than you used to.",
              "You get colds or headaches more often, or you keep putting off your own checkups.",
              "You have stopped doing things you used to enjoy.",
              "You feel sad, hopeless or numb most days.",
              "You are eating, drinking or using other substances more to cope.",
            ],
          },
          {
            p: "If you have thoughts of harming yourself or the person you care for, call or text 988, the Suicide and Crisis Lifeline, or call 911. Those feelings are a sign you need support right now, and help is available.",
          },
        ],
      },
      {
        id: "ask-for-help",
        heading: "Ask for specific help",
        blocks: [
          {
            p: "People often say “let me know if you need anything,” and then nothing happens. That’s usually because they don’t know what to offer. Make it easy for them. Keep a short list of tasks someone else could do, and hand one out when people ask.",
          },
          {
            ul: [
              "Sit with Mom on Tuesday afternoons so you can run errands.",
              "Pick up prescriptions or groceries once a week.",
              "Drive Dad to his cardiology appointment next month.",
              "Handle the bills, insurance calls or paperwork from home.",
              "Call your parent every evening so you don’t have to.",
            ],
          },
          {
            p: "Brothers, sisters and other relatives can help even from far away. Our guide on [sharing care among siblings](/resources/sharing-care-among-siblings) covers how to split the work fairly.",
          },
        ],
      },
      {
        id: "local-support",
        heading: "Support programs in your community",
        blocks: [
          {
            p: "The National Family Caregiver Support Program is a federal program that funds help for family caregivers through states and local Area Agencies on Aging. It serves adults caring for someone 60 or older, and people caring for someone of any age with Alzheimer’s disease or a related dementia.",
          },
          { p: "Depending on where you live, the program can offer:" },
          {
            ul: [
              "Information about services in your area.",
              "Help getting connected to those services.",
              "Counseling, support groups and caregiver training.",
              "Respite care, so you can take a break.",
              "Limited extra services, which vary by area.",
            ],
          },
          {
            p: "What is available, and any waitlists, depend on your state and county. To find your local agency, use the [Eldercare Locator](https://eldercare.acl.gov/) or call 1-800-677-1116.",
          },
          {
            p: "Support groups can help more than people expect. Hearing from others in the same spot makes you feel less alone, and members often share practical tips about local doctors, programs and paperwork. Many groups meet online. Hospitals, senior centers and faith communities often host them too.",
          },
        ],
      },
      {
        id: "breaks",
        heading: "Take real breaks",
        blocks: [
          {
            p: "A break is not a luxury. It is how you keep going. Respite care means someone else takes over for a few hours, a day or a short stay so you can rest. It can come from a home care aide, an adult day program or a short stay in a senior living community. Read [what is respite care?](/resources/what-is-respite-care) to learn how to set it up.",
          },
          {
            p: "Small breaks count too. A walk outside, a lunch with a friend or going to bed a little earlier can help. Put them on your calendar like appointments, or they won’t happen.",
          },
          {
            tip: "Plan your first respite break before you feel desperate for one. It is easier to find a good fit when you are not in a crisis.",
          },
        ],
      },
      {
        id: "your-doctor",
        heading: "Talk to your own doctor",
        blocks: [
          {
            p: "Tell your doctor that you are a caregiver. It helps them understand your stress, sleep and health. They can check for depression and anxiety, and they may know about local support groups or counseling. If you feel anxious or down most days, ask for a referral to a counselor. Check with your health plan about what it covers.",
          },
          {
            p: "Keep your own appointments, screenings and prescriptions up to date. It is common for caregivers to put their own health last. Your parent needs you healthy.",
          },
        ],
      },
      {
        id: "work",
        heading: "Protecting your job",
        blocks: [
          {
            p: "The federal Family and Medical Leave Act (FMLA) lets eligible employees take up to 12 workweeks of unpaid, job-protected leave in a 12-month period to care for a spouse, child or parent with a serious health condition. Your group health coverage continues during the leave on the same terms. Parents-in-law are not covered under the federal law.",
          },
          { p: "You are generally eligible if:" },
          {
            ul: [
              "Your employer is covered. This includes private employers with 50 or more employees, and public agencies of any size.",
              "You have worked there for at least 12 months.",
              "You worked at least 1,250 hours in the 12 months before your leave.",
              "Your employer has at least 50 employees within 75 miles of your worksite.",
            ],
          },
          {
            p: "You don’t have to take the leave all at once. When it is medically necessary, you can take it in separate blocks or work a reduced schedule. Some states offer more protection or paid family leave, so check with your state labor department too. The U.S. Department of Labor has tips on [how to talk to your employer about leave](https://www.dol.gov/agencies/whd/fmla/how-to-talk-to-your-employer-about-leave).",
          },
          {
            p: "Ask your HR department about other options as well. Some employers offer flexible hours, remote work or an employee assistance program with free counseling.",
          },
        ],
      },
      {
        id: "when-home-is-not-enough",
        heading: "When care at home is no longer enough",
        blocks: [
          {
            p: "Sometimes burnout is a sign that your parent needs more care than one person can give. That is not a failure. Assisted living or memory care can take over daily tasks, so you can go back to being a son, daughter or spouse. Our guide on [signs it may be time for more support](/resources/signs-it-may-be-time-for-more-support-at-home) can help you think it through. You can also talk to a [free care advisor](/request?type=advice) about options near you.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "National Family Caregiver Support Program (Administration for Community Living)",
        url: "https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
      {
        label: "Taking Care of Yourself: Tips for Caregivers (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/caregiving/taking-care-yourself-tips-caregivers",
      },
      { label: "Family and Medical Leave Act (U.S. Department of Labor)", url: "https://www.dol.gov/agencies/whd/fmla" },
      { label: "988 Suicide and Crisis Lifeline", url: "https://988lifeline.org/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "what-is-respite-care",
    title: "What is respite care?",
    summary:
      "Respite care gives family caregivers a break while someone else looks after their loved one. Learn the main types, how to arrange it and how families pay for it.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Respite care is short-term care that lets the usual caregiver rest. It can be a few hours, a full day or a stay of several days or weeks.",
      "The three main types are in-home respite, adult day programs and short stays in a senior living community.",
      "Most families pay privately. Some help may come from local Area Agencies on Aging, state programs or Medicaid waivers, depending on where you live.",
      "If your loved one is on Medicare hospice, the hospice benefit can cover inpatient respite for up to 5 days at a time.",
      "Plan ahead. A trial visit and a written routine make the first respite stay go more smoothly.",
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What respite care means",
        blocks: [
          {
            p: "Respite care is short-term care for an older adult so that the person who usually cares for them can take a break. The break might be for an afternoon, a weekend away, a work trip or your own surgery. The goal is the same: your loved one is safe and looked after, and you get time to rest.",
          },
          {
            p: "Respite is not only for emergencies. Regular breaks help many caregivers keep going for longer. If you feel worn down, read our guide on [caring for the caregiver](/resources/caring-for-the-caregiver).",
          },
        ],
      },
      {
        id: "types",
        heading: "The main types of respite",
        blocks: [
          {
            p: "In-home respite. A home care aide or companion comes to the house for a few hours or longer. Your parent stays in familiar surroundings. This works well for short breaks and for people who get upset by change. See our page on [in-home care](/in-home-care).",
          },
          {
            p: "Adult day programs. Your parent spends the day at a center with activities, meals and supervision, then comes home in the evening. Some programs offer health services, such as help with medications. This suits caregivers who work during the day.",
          },
          {
            p: "Short stays in a community. Many assisted living, memory care and nursing communities offer furnished apartments for stays of a few days to a few weeks. Your parent gets meals, help with daily tasks and staff on site around the clock. Learn more on our [respite care](/respite-care) page.",
          },
          {
            p: "Informal respite. A relative, friend, neighbor or volunteer from a faith community can also give you a break. It is still respite, even if no one is paid.",
          },
        ],
      },
      {
        id: "when-it-helps",
        heading: "When respite helps most",
        blocks: [
          {
            ul: [
              "You are exhausted, sick or need surgery yourself.",
              "You have a trip, wedding or work event you can’t miss.",
              "Your parent is recovering at home and needs more help for a while.",
              "You want to see how your parent does in a senior living community before a longer move.",
              "You need regular time each week to work, rest or care for your own family.",
            ],
          },
          {
            tip: "A short respite stay can work as a trial run. If your parent may need assisted living or memory care later, a week or two in a community can show both of you what daily life there is like.",
          },
        ],
      },
      {
        id: "paying",
        heading: "How families pay for respite",
        blocks: [
          {
            p: "Most families pay for respite out of pocket. Costs vary widely by type, location and how much care your parent needs, so ask each provider for its rates in writing. Here are other places to look for help:",
          },
          {
            ul: [
              "Area Agencies on Aging. The National Family Caregiver Support Program funds respite and other caregiver services through local agencies. What they offer, and any waitlists, varies by area. Find yours through the [Eldercare Locator](https://eldercare.acl.gov/) or by calling 1-800-677-1116.",
              "Medicaid. Many states run home and community-based services waivers that can include respite for people who qualify. Rules and services differ by state, so ask your state Medicaid office.",
              "Medicare hospice. If your loved one is in hospice under Medicare, the hospice team can arrange inpatient respite care in a Medicare-approved facility for up to 5 days each time. You may owe a small copayment. Regular Medicare does not cover respite outside of hospice.",
              "Veterans benefits. If your parent is a veteran, ask the VA about caregiver support and respite. See our guide on [using VA benefits](/resources/using-va-benefits-for-assisted-living).",
              "Long-term care insurance. Some policies cover respite or adult day care. Read our guide on [long-term care insurance](/resources/long-term-care-insurance-explained), and check your parent’s policy.",
            ],
          },
          {
            p: "For a fuller picture, see [does Medicare cover senior living?](/resources/does-medicare-cover-senior-living)",
          },
        ],
      },
      {
        id: "arranging",
        heading: "How to arrange respite",
        blocks: [
          {
            ol: [
              "Decide what kind of break you need: a few hours a week, a full day or a longer stay.",
              "Search for providers. The [ARCH National Respite Locator](https://archrespite.org/caregiver-resources/respitelocator/) can help, along with your Area Agency on Aging. You can also [search communities by ZIP code](/search) and ask which ones offer short stays.",
              "Call early. Short-stay apartments can fill up, especially around holidays.",
              "Ask what the community or agency needs before the stay. Many ask for a doctor’s form, a medication list and recent health records.",
              "Visit or meet the caregiver ahead of time if you can.",
              "Get the price, what it includes and the cancellation policy in writing.",
            ],
          },
          {
            p: "ARCH notes that its locator lists providers for information only and does not check their background or quality. Do your own checking, just as you would for any care provider.",
          },
        ],
      },
      {
        id: "preparing",
        heading: "Preparing your loved one",
        blocks: [
          {
            p: "Change can be hard, especially for someone with dementia. Talk about the plan in simple, positive terms a few days ahead. Some people respond well to hearing it is a short visit or a chance for you to rest. Others do better with less notice. You know your parent best.",
          },
          { p: "Pack and write down what the new caregivers need to know:" },
          {
            checklist: [
              "A current list of medications, doses and times",
              "Doctor names and phone numbers",
              "Copies of insurance cards and any advance directives",
              "Daily routine: wake time, meals, naps, bedtime",
              "Food likes, dislikes and allergies",
              "What calms them down and what upsets them",
              "Favorite clothes, a blanket, photos and other comfort items",
              "Glasses, hearing aids, dentures and chargers",
            ],
          },
          {
            p: "Ask how staff will reach you during the stay, and give them a backup contact in case you are traveling. Then let yourself rest. It is normal to feel guilty the first time. Most caregivers find it gets easier, and many say they come back more patient.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "National Family Caregiver Support Program (Administration for Community Living)",
        url: "https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program",
      },
      { label: "Hospice care coverage (Medicare.gov)", url: "https://www.medicare.gov/coverage/hospice-care" },
      {
        label: "Find a Respite Provider: National Respite Locator (ARCH National Respite Network)",
        url: "https://archrespite.org/caregiver-resources/respitelocator/",
      },
      {
        label: "Home & Community-Based Services 1915(c) (Medicaid.gov)",
        url: "https://www.medicaid.gov/medicaid/home-community-based-services/home-community-based-services-authorities/home-community-based-services-1915c",
      },
      {
        label: "What Is Respite Care? (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/caregiving/what-respite-care",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "sharing-care-among-siblings",
    title: "Sharing care among siblings",
    summary:
      "When a parent needs more help, brothers and sisters often end up with very different loads. Here is how to hold a family meeting, split the work fairly and handle conflict.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Start with a family meeting that includes your parent when possible. Agree on facts before you talk about plans.",
      "Divide tasks by strengths and location. Siblings who live far away can still take on real jobs, like bills and insurance calls.",
      "Talk openly about money. If one sibling will be paid for care, put it in a written agreement drafted with an elder law attorney.",
      "Use a shared calendar and regular updates so no one is surprised.",
      "If talks keep breaking down, a neutral mediator or care manager can help.",
    ],
    sections: [
      {
        id: "family-meeting",
        heading: "Start with a family meeting",
        blocks: [
          {
            p: "Care often falls on whoever lives closest, and resentment builds quietly. A planned family meeting gives everyone a chance to see the full picture and take a share. Hold it in person or by video so siblings who live far away can join.",
          },
          {
            p: "Include your parent if they are able. It is their life, and decisions go better when they help make them. If your parent has dementia, you can still ask about their wishes in simple terms and share the results with them afterward.",
          },
          { p: "A simple agenda keeps things on track:" },
          {
            ol: [
              "What is going on with Mom or Dad’s health and daily life right now? Share what each of you has seen.",
              "What help do they need today, and what might they need in the next year?",
              "What does your parent want?",
              "Who can do what?",
              "How will we pay for care?",
              "When will we check in again?",
            ],
          },
          {
            tip: "Send a short summary after the meeting with who agreed to do what. It prevents “I never said that” later.",
          },
        ],
      },
      {
        id: "dividing-tasks",
        heading: "Divide tasks by strengths and location",
        blocks: [
          {
            p: "Fair does not always mean equal. A sibling who lives nearby can handle hands-on care. A sibling across the country can still take a real job. Think about what each person is good at and has time for.",
          },
          {
            ul: [
              "Nearby: rides to appointments, weekly visits, grocery runs, checking on the house.",
              "Far away: paying bills, insurance and Medicare calls, researching options, scheduling, ordering supplies.",
              "Good with numbers: tracking expenses and budgeting.",
              "Good with people: talking with doctors, staff and your parent about hard topics.",
              "Flexible schedule: covering breaks so the main caregiver can rest.",
            ],
          },
          {
            p: "Siblings who live far away can also plan visits to give the main caregiver time off. A few days a few times a year can make a big difference. Our guide on [respite care](/resources/what-is-respite-care) covers other ways to arrange breaks.",
          },
        ],
      },
      {
        id: "money",
        heading: "Talk openly about money",
        blocks: [
          {
            p: "Money is often the hardest topic. Start with your parent’s own income, savings and insurance, since that is usually the first source for care. Our guide on [budgeting for senior living](/resources/budgeting-for-senior-living) can help you build a plan.",
          },
          { p: "Questions to settle as a family:" },
          {
            ul: [
              "Who has legal authority to manage your parent’s money, such as a power of attorney?",
              "Will siblings chip in for care? If so, how much, and how will you track it?",
              "How will you share receipts and records so everyone can see where money goes?",
              "Will one sibling be paid for providing care?",
            ],
          },
          {
            p: "Paying a family member for care is common, but it raises questions about taxes, Medicaid eligibility and fairness among heirs. If you go this route, have an elder law attorney draft a written caregiver agreement. It should spell out the tasks, hours and pay. A tax professional can explain any tax effects for your family.",
          },
        ],
      },
      {
        id: "staying-in-touch",
        heading: "Keep everyone informed",
        blocks: [
          {
            p: "Most sibling conflict comes from surprises. Simple tools help everyone stay on the same page:",
          },
          {
            ul: [
              "A shared online calendar for appointments, visits and who is covering what.",
              "A group text or email for quick updates after doctor visits.",
              "A shared document with medications, doctors, insurance details and key passwords kept safe.",
              "A regular check-in call, maybe every week or every month.",
            ],
          },
          {
            p: "The National Institute on Aging offers free [caregiver worksheets](https://www.nia.nih.gov/health/caregiving/caregiver-worksheets) you can use to track tasks and contacts.",
          },
        ],
      },
      {
        id: "conflict",
        heading: "Handling conflict",
        blocks: [
          {
            p: "Old family roles tend to come back when a parent gets sick. The sibling who always took charge may take over again. Someone may feel left out or blamed. Grief over a parent’s decline can come out as anger.",
          },
          { p: "A few habits help:" },
          {
            ul: [
              "Talk about what you have seen, not what you think others are doing wrong.",
              "Say thank you. The main caregiver rarely hears it enough.",
              "Listen to the sibling who disagrees. They may have noticed something you missed.",
              "Keep your parent’s wishes at the center of every decision.",
              "Take a break from the conversation when it gets heated, and set a time to come back to it.",
            ],
          },
          {
            p: "It also helps to review the plan every few months. Your parent’s needs will change, and so will each sibling’s life. A job change, a new baby or a health problem can shift who is able to do what. Planned check-ins make it normal to adjust, instead of waiting until someone is resentful or burned out.",
          },
          {
            p: "If one sibling does most of the hands-on care, the others can still lighten the load in ways that count. Covering the cost of a weekly aide, sending meals or paying for a few days of respite are all real contributions.",
          },
        ],
      },
      {
        id: "outside-help",
        heading: "When to bring in outside help",
        blocks: [
          {
            p: "If talks keep breaking down, a neutral person can help. Elder mediators are trained to help families make care decisions together. Geriatric care managers, often social workers or nurses, can assess your parent’s needs and suggest a plan. Hearing it from an outside expert can help siblings agree. Your local Area Agency on Aging, which you can find through the [Eldercare Locator](https://eldercare.acl.gov/), may know of services near you.",
          },
          {
            p: "If you are weighing a move to senior living, our [free care advisors](/request?type=advice) can talk through options with the whole family. You can also [save and compare communities](/saved) and share the list with your siblings.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Sharing Caregiving Responsibilities with Family Members (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/caregiving/sharing-caregiving-responsibilities",
      },
      {
        label: "Caregiver Worksheets (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/caregiving/caregiver-worksheets",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "hiring-in-home-help",
    title: "Hiring in-home help",
    summary:
      "In-home help can keep a parent safe at home longer. Learn the difference between home care and home health, how to hire through an agency or on your own, and what to watch for.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Home care is non-medical help with daily tasks. Home health is medical care ordered by a doctor, and Medicare covers it only when certain conditions are met.",
      "Hiring through an agency costs more but the agency handles screening, payroll and backup caregivers. Hiring on your own can make you a household employer with tax duties.",
      "Check references and run a background check, and interview in person before anyone starts.",
      "Write a clear care plan and check in often, especially in the first few weeks.",
      "Never give a caregiver access to bank accounts or cards, and watch for changes in your parent’s mood or money.",
    ],
    sections: [
      {
        id: "home-care-vs-home-health",
        heading: "Home care and home health are not the same",
        blocks: [
          {
            p: "Home care is non-medical help. Aides or companions help with bathing, dressing, meals, light housework, errands and company. Families usually pay for it privately. Some long-term care insurance policies and state Medicaid programs may help. See our page on [in-home care](/in-home-care).",
          },
          {
            p: "Home health is medical care at home, such as skilled nursing, physical therapy or wound care. A doctor or other provider must see your parent and order it, and a Medicare-certified home health agency must provide it.",
          },
          {
            p: "Medicare can cover home health when your parent needs part-time or intermittent skilled care and is “homebound,” meaning leaving home takes a lot of effort or isn’t recommended. When those conditions are met, a home health aide can also help with bathing and dressing for a time. But Medicare does not pay for:",
          },
          {
            ul: [
              "Care around the clock at home.",
              "Meal delivery.",
              "Homemaker services like shopping and cleaning that aren’t part of the care plan.",
              "Personal care, such as help with bathing or dressing, when that is the only care needed.",
            ],
          },
          {
            p: "That last point surprises many families. If your parent mainly needs help with daily tasks, you will likely be paying for home care yourself. Our guide on [Medicare and senior living](/resources/does-medicare-cover-senior-living) explains more.",
          },
        ],
      },
      {
        id: "agency-or-independent",
        heading: "Hiring through an agency or on your own",
        blocks: [
          {
            p: "Through an agency, the agency finds, screens and pays the caregiver, and sends a backup if someone is sick. You pay more per hour, but you have less work and less risk. Ask whether the caregivers are employees of the agency or independent contractors, and get the answer in writing. Ask about licensing too, since rules vary by state.",
          },
          {
            p: "Hiring on your own often costs less per hour and gives you more choice. It also puts more on you. You handle screening, scheduling, backup care and taxes.",
          },
          {
            p: "If you control what work a caregiver does and how they do it, the IRS generally treats them as your household employee. If you pay one household employee cash wages above a yearly limit, you generally must withhold and pay Social Security and Medicare taxes and file a Form W-2. You may also owe federal unemployment tax. You report these taxes on Schedule H with your tax return. The IRS updates the dollar limits each year in [Publication 926](https://www.irs.gov/forms-pubs/about-publication-926). Some state taxes and workers’ compensation rules may also apply. Talk with a tax professional before you start paying someone directly.",
          },
        ],
      },
      {
        id: "screening",
        heading: "Screening and interviewing",
        blocks: [
          { p: "Whether you use an agency or not, ask these questions:" },
          {
            ul: [
              "What training or certifications do you have?",
              "Have you cared for someone with needs like my parent’s, such as dementia or diabetes?",
              "What would you do if my mother fell or seemed confused?",
              "How do you handle someone who refuses help with bathing?",
              "What hours can you work, and what happens if you are sick?",
              "Can you drive, and do you have a clean driving record and insurance?",
            ],
          },
          {
            p: "Call at least two references and ask about reliability, honesty and how the person treated the older adult. If you hire on your own, run a background check with the person’s written consent. Ask an agency what checks it runs on its staff.",
          },
          {
            p: "Let your parent meet the top choice before you decide. A good match in personality matters as much as skills.",
          },
          {
            p: "When you talk with agencies, also ask how they train and supervise their aides, whether a nurse or supervisor visits, how they handle complaints and how much notice you need to give to change or cancel service. Get the rates, minimum hours and any extra fees in writing.",
          },
        ],
      },
      {
        id: "care-plan",
        heading: "Write a clear care plan",
        blocks: [
          { p: "Put expectations in writing so nothing is left to guesswork. Include:" },
          {
            checklist: [
              "Daily tasks, such as meals, bathing, dressing, walks and light housework",
              "Medication reminders, with a current list (and who is allowed to handle medications)",
              "Doctor and emergency contacts",
              "Your parent’s routine, likes, dislikes and what calms them",
              "Rules on visitors, phone use and driving your parent’s car",
              "Pay rate, schedule, overtime and how to request time off",
              "How and when to update you",
            ],
          },
          {
            tip: "Keep a simple notebook or shared note where the caregiver writes what happened each shift. It helps you spot changes early.",
          },
        ],
      },
      {
        id: "supervising",
        heading: "Supervising and red flags",
        blocks: [
          {
            p: "Check in often, especially in the first month. Drop by at different times. Ask your parent how things are going, and watch how they act around the caregiver.",
          },
          { p: "Look into it right away if you notice:" },
          {
            ul: [
              "Your parent seems afraid, withdrawn or unusually quiet.",
              "Bruises, poor hygiene or weight loss you can’t explain.",
              "Missing cash, jewelry, checks or medications.",
              "New charges, withdrawals or changes to accounts or wills.",
              "The caregiver tries to keep you away or talks about money troubles.",
            ],
          },
          {
            p: "Protect your parent’s money. Don’t share bank cards, PINs or online passwords with a caregiver. If a caregiver needs to buy groceries, use a prepaid card with a low limit and keep receipts. If you suspect abuse or theft, contact your local Adult Protective Services office or the police. The [Eldercare Locator](https://eldercare.acl.gov/) can help you find the right local contact.",
          },
        ],
      },
      {
        id: "when-to-reconsider",
        heading: "When home care is not enough",
        blocks: [
          {
            p: "Many families start with a few hours a week, then add more. If your parent needs help around the clock or has growing memory problems, compare the costs of full-time home care with [assisted living](/assisted-living) or [memory care](/memory-care). Our guide on [understanding the costs of senior living](/resources/understanding-the-costs-of-senior-living) can help you compare.",
          },
        ],
      },
    ],
    sources: [
      { label: "Home health services coverage (Medicare.gov)", url: "https://www.medicare.gov/coverage/home-health-services" },
      {
        label: "Topic no. 756, Employment taxes for household employees (IRS)",
        url: "https://www.irs.gov/taxtopics/tc756",
      },
      {
        label: "Publication 926, Household Employer’s Tax Guide (IRS)",
        url: "https://www.irs.gov/forms-pubs/about-publication-926",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "a-checklist-for-moving-day",
    title: "A checklist for moving day",
    summary:
      "Moving a parent into senior living has a lot of moving parts. Use these checklists for the weeks before, the day before, moving day and the first week.",
    readMinutes: 5,
    checked: "2026-12",
    takeaways: [
      "Start four to six weeks out. Confirm move-in requirements with the community early.",
      "Keep medications, documents and daily essentials in a separate bag that travels with you, not the movers.",
      "Set up the new apartment before your parent arrives if you can, so it feels ready.",
      "Plan for a quiet first evening and visit often in the first week.",
      "Mixed feelings are normal. Give your parent, and yourself, time to adjust.",
    ],
    sections: [
      {
        id: "weeks-before",
        heading: "Four to six weeks before",
        blocks: [
          {
            p: "Most of the work happens before the truck arrives. Start with what the community needs from you, since some items take time to get. Every community has its own rules, so treat these lists as a starting point and add their requirements.",
          },
          {
            p: "Choose one person in the family to be the main contact with the community and the movers. It keeps messages from getting crossed. Share a copy of the plan with everyone helping.",
          },
          {
            checklist: [
              "Ask the community for its move-in checklist and any required forms",
              "Schedule any health assessment or doctor’s visit the community requires",
              "Read and sign the residency agreement (see our guide on [reading a residency agreement](/resources/reading-a-residency-agreement))",
              "Get the apartment floor plan and measurements",
              "Decide what furniture and belongings will come (see [downsizing a family home](/resources/downsizing-a-family-home))",
              "Book movers or line up family helpers",
              "Ask the community about move-in hours, elevator use and parking for the truck",
              "Set up phone, internet and TV service if the community doesn’t include them",
              "Start forwarding mail with the Postal Service",
              "Tell Social Security, Medicare, banks, pension plans and insurers about the new address",
            ],
          },
        ],
      },
      {
        id: "week-before",
        heading: "The last week",
        blocks: [
          {
            checklist: [
              "Refill prescriptions so there is enough for at least a couple of weeks",
              "Ask the pharmacy how to transfer prescriptions, or whether the community uses its own pharmacy",
              "Make a current list of all medications, doses and times",
              "Label furniture and boxes with your parent’s name and the room they go in",
              "Label clothes, glasses, hearing aids and walkers with your parent’s name",
              "Take photos of how favorite shelves or a bedside table are arranged at home, so you can set them up the same way",
              "Confirm the moving time with the movers and the community",
              "Plan who will stay with your parent on moving day",
            ],
          },
          {
            p: "Talk with your parent about what the day will look like. Keep it simple and positive. Some people like knowing every step. Others, especially people with memory loss, may feel calmer with fewer details. Ask the community’s staff what has worked for other families.",
          },
        ],
      },
      {
        id: "day-before",
        heading: "The day before",
        blocks: [
          { p: "Pack a bag that travels with you, not the movers. Include:" },
          {
            checklist: [
              "All medications in their original bottles, plus the medication list",
              "Insurance cards, ID, and copies of power of attorney and advance directives",
              "Glasses, hearing aids, dentures and chargers",
              "Two or three days of clothes, pajamas and toiletries",
              "A favorite blanket, pillow and a few framed photos",
              "Phone and charger, plus a list of family phone numbers",
              "Snacks and a water bottle",
            ],
          },
          {
            tip: "If your parent has dementia, ask the staff for advice on timing. Some families have the furniture set up first, then bring their parent over later in the day when the room is ready.",
          },
        ],
      },
      {
        id: "moving-day",
        heading: "Moving day",
        blocks: [
          {
            checklist: [
              "Keep your parent away from the busiest part of the move if possible, with a family member or friend",
              "Set up the bed first, made with familiar sheets and blankets",
              "Unpack the bathroom basics and set out a nightlight",
              "Hang photos, set out favorite things and arrange the chair where they like to sit",
              "Hand the medication list and medications to the nurse or wellness staff, as the community directs",
              "Meet the staff who will help your parent each day and share key details about their routine",
              "Keep walkways clear of boxes and cords",
              "Plan a calm, simple dinner, in the dining room or the apartment",
            ],
          },
          {
            p: "It is fine to leave some boxes for later. A room that feels lived in matters more than one that is fully unpacked.",
          },
          {
            p: "Decide ahead of time how you will say goodbye at the end of the day. A long, drawn-out goodbye can make leaving harder for both of you. A warm, simple one works better, along with a clear plan for when you will be back, such as “I’ll come for lunch tomorrow.” Let staff know when you are leaving so someone can check in with your parent that evening.",
          },
          {
            p: "Take care of yourself too. Moving day is long and physically hard. Eat, drink water and let others carry the heavy boxes.",
          },
        ],
      },
      {
        id: "first-week",
        heading: "The first week",
        blocks: [
          {
            checklist: [
              "Visit or call often, at different times of day",
              "Ask staff how your parent is eating, sleeping and joining in",
              "Check that medications are being given as expected",
              "Go to an activity or a meal together",
              "Introduce your parent to a neighbor or two",
              "Make a list of anything missing and bring it next visit",
              "Schedule the first care plan meeting with staff, if the community holds one",
            ],
          },
          {
            p: "Mixed feelings are normal on both sides. Your parent may ask to go home, and you may feel guilt or grief. These feelings usually ease with time. Our guide on [making a new apartment feel like home](/resources/making-a-new-apartment-feel-like-home) has ideas for the weeks ahead.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Taking Medicines Safely as You Age (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/medicines-and-medication-management/taking-medicines-safely-you-age",
      },
      {
        label: "Check for Safety: A Home Fall Prevention Checklist for Older Adults (CDC)",
        url: "https://www.cdc.gov/steadi/pdf/steadi-brochure-checkforsafety-508.pdf",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "downsizing-a-family-home",
    title: "Downsizing a family home",
    summary:
      "Sorting through a lifetime of belongings is hard work and full of feeling. Here is a room-by-room plan that keeps your parent involved and avoids last-minute pressure.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Start early. Downsizing almost always takes longer than families expect.",
      "Use the new apartment’s floor plan to decide what furniture fits.",
      "Let your parent lead decisions where possible, and go at a pace they can handle.",
      "Sort items into keep, give to family, sell, donate and discard.",
      "A senior move manager can help with sorting, selling and setting up the new place.",
    ],
    sections: [
      {
        id: "start-early",
        heading: "Start early and go slowly",
        blocks: [
          {
            p: "A home that held a family for decades holds a lot of memories. Sorting it can be tiring and emotional for everyone. Start as soon as you know a move is coming, even if the date isn’t set. Short sessions of an hour or two work better than marathon weekends, especially for an older parent.",
          },
          {
            p: "If the move is still a ways off, small steps now help later. Clearing a guest room or a closet makes the final push easier. If you haven’t yet had the conversation about moving, see [how to talk with a parent about senior living](/resources/how-to-talk-with-a-parent-about-senior-living).",
          },
        ],
      },
      {
        id: "floor-plan",
        heading: "Start with the new floor plan",
        blocks: [
          {
            p: "Ask the community for the floor plan and room measurements of the new apartment. Then measure the furniture your parent loves most. Graph paper or a free online room planner can help you see what fits.",
          },
          { p: "Focus first on the pieces your parent uses every day:" },
          {
            ul: [
              "Their favorite chair",
              "A bed and nightstand",
              "A small table for meals or puzzles",
              "A dresser or storage piece",
              "Shelves or a cabinet for photos and keepsakes",
            ],
          },
          {
            p: "Leave room to move around. Clear paths matter for walkers and wheelchairs, and they help prevent falls. Our guide on [making a new apartment feel like home](/resources/making-a-new-apartment-feel-like-home) covers safety in more detail.",
          },
        ],
      },
      {
        id: "room-by-room",
        heading: "A room-by-room plan",
        blocks: [
          {
            p: "Start with rooms that have the least emotional weight, like a garage, guest room or linen closet. Early wins build momentum. Save photo albums, letters and the main bedroom for later, when everyone has found a rhythm.",
          },
          { p: "Set up five areas or bins in each room:" },
          {
            ol: [
              "Keep: items going to the new apartment.",
              "Family: items promised to children, grandchildren or friends.",
              "Sell: furniture, collections or valuables worth selling.",
              "Donate: usable items for charity.",
              "Discard: broken, expired or worn-out items.",
            ],
          },
          {
            p: "Go through one room fully before moving on. Use colored stickers or tape to mark which pile each large item belongs to.",
          },
          {
            tip: "Before you start, set aside a box for important papers like wills, deeds, insurance policies, tax records and bank statements. Keep it with you, not with the general sorting.",
          },
        ],
      },
      {
        id: "involve-parent",
        heading: "Keep your parent in charge",
        blocks: [
          {
            p: "It is their home and their belongings. Even when you know a piece won’t fit, let your parent be part of the decision. Being included helps people accept a hard change.",
          },
          { p: "A few ways to make choices easier:" },
          {
            ul: [
              "Ask open questions, such as “Which of these do you use most?” or “Which one has the best memories?”",
              "Offer a small number of choices at a time, like picking two of five vases.",
              "Ask what they want to happen to an item they are letting go of. Knowing a grandchild will use the dining table can make it easier to part with.",
              "Take breaks when emotions run high.",
            ],
          },
          {
            p: "Avoid throwing things out when your parent isn’t looking. It can damage trust and cause real distress.",
          },
          {
            p: "If your parent has memory loss, sorting can be confusing and upsetting. Keep sessions short, work in a quiet room and focus on a few items at a time. You may need to make more of the decisions yourself. When you can, still offer simple choices, like which of two sweaters to bring.",
          },
          {
            p: "Siblings and grandchildren may have strong feelings about the family home too. Agree early on how you will decide who gets what, such as taking turns choosing items. Writing it down helps avoid hurt feelings later.",
          },
        ],
      },
      {
        id: "sentimental",
        heading: "Handling sentimental items",
        blocks: [
          {
            p: "Photos, letters, holiday decorations and children’s artwork are often the hardest to sort. You don’t have to keep everything to keep the memories.",
          },
          {
            ul: [
              "Choose a few favorites to display and store the rest in one labeled box.",
              "Take photos of items before letting them go, and make a small album.",
              "Scan old photos and letters, then share digital copies with family.",
              "Record your parent telling the story behind special items.",
              "Ask family members which keepsakes they would like before the move.",
            ],
          },
        ],
      },
      {
        id: "selling-donating",
        heading: "Selling, donating and clearing out",
        blocks: [
          {
            p: "Most household items sell for less than families expect. Have realistic hopes, and decide how much time selling is worth to you. Options include estate sale companies, consignment shops, online marketplaces and auction houses for valuable pieces. For items like jewelry, art or collections, an appraisal can tell you what they are worth.",
          },
          {
            p: "Many charities will pick up furniture and household goods. Ask for a receipt. A tax professional can tell you whether donations can be deducted for your parent. For what is left, a junk removal service can clear the house quickly.",
          },
        ],
      },
      {
        id: "move-managers",
        heading: "Getting outside help",
        blocks: [
          {
            p: "Senior move managers specialize in helping older adults downsize and move. Many can help sort, arrange sales or donations, hire movers, and unpack and set up the new apartment. They can also be a calm, neutral voice when family members disagree. Ask for references and a written estimate, and check what is included. The community your parent is moving to may know of local options.",
          },
          {
            p: "Watch out for anyone pushing your parent to sell things quickly or for very little. Your parent should never feel rushed into signing a contract. If you are not sure about an offer, take time to get a second opinion.",
          },
          {
            p: "Once you know what is coming, use our [checklist for moving day](/resources/a-checklist-for-moving-day) to plan the move itself.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Aging in Place: Growing Older at Home (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/aging-place/aging-place-growing-older-home",
      },
      {
        label: "Preventing Falls at Home: Room by Room (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/falls-and-falls-prevention/preventing-falls-home-room-room",
      },
      { label: "Eldercare Locator (Administration for Community Living)", url: "https://eldercare.acl.gov/" },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "making-a-new-apartment-feel-like-home",
    title: "Making a new apartment feel like home",
    summary:
      "A new apartment feels strange at first. Familiar things, a safe layout, steady routines and regular visits help your parent settle in.",
    readMinutes: 6,
    checked: "2026-12",
    takeaways: [
      "Familiar furniture, photos and bedding help a new space feel like theirs.",
      "Arrange the room to prevent falls: clear paths, no loose rugs, good lighting and nightlights.",
      "Keep daily routines as close to the old ones as possible.",
      "Encourage activities and new friendships, but let your parent go at their own pace.",
      "Talk with staff if your parent stays withdrawn, stops eating or seems more confused after the first few weeks.",
    ],
    sections: [
      {
        id: "familiar-things",
        heading: "Bring the familiar",
        blocks: [
          {
            p: "The quickest way to make a new place feel like home is to fill it with things your parent already loves. Bring their own bedspread and pillows, their favorite chair, a well-loved lamp and the throw that always sat on the couch.",
          },
          {
            ul: [
              "Hang family photos and favorite art at eye level.",
              "Set up the bedside table the way it was at home.",
              "Bring the coffee mug they use every morning.",
              "Put a familiar clock or radio where they can see and reach it.",
              "Add a plant, if they like caring for one.",
            ],
          },
          {
            p: "For someone with memory loss, familiar items can be even more comforting. A memory box or a shelf of photos by the door can also help them find their room.",
          },
        ],
      },
      {
        id: "safety",
        heading: "Set up the room for safety",
        blocks: [
          {
            p: "Falls are a real risk for older adults, and a new space adds to it because everything is unfamiliar. The CDC and the National Institute on Aging suggest simple changes that help prevent falls:",
          },
          {
            ul: [
              "Keep walking paths clear of furniture, boxes and cords.",
              "Remove throw rugs, or secure them with double-sided tape or a non-slip backing.",
              "Put a nightlight in the bedroom and bathroom, and on the path between them.",
              "Make sure there is a light switch or lamp your parent can reach from bed.",
              "Ask whether grab bars are installed next to the toilet and in the shower.",
              "Keep everyday items on lower shelves so your parent doesn’t need a step stool.",
              "Choose sturdy, non-slip shoes and slippers.",
            ],
          },
          {
            p: "Many assisted living apartments are designed with safety in mind. Still, walk through the space with staff and ask what else they recommend. If your parent uses a walker, make sure it fits easily through every doorway and around the bed.",
          },
          {
            tip: "Ask your parent’s doctor to review their medications after the move. Some medicines can cause dizziness, and new surroundings can make that more likely to lead to a fall.",
          },
        ],
      },
      {
        id: "lighting",
        heading: "Light and comfort",
        blocks: [
          {
            p: "Older eyes need more light. Add a reading lamp by the favorite chair, and use bright, warm bulbs. Open the curtains during the day. Natural light can lift mood and help with sleep.",
          },
          {
            p: "Pay attention to temperature and noise too. A familiar blanket, a small fan or a white noise machine can make the first nights easier.",
          },
        ],
      },
      {
        id: "routines",
        heading: "Keep routines steady",
        blocks: [
          {
            p: "Routines give the day a shape. Tell staff about your parent’s habits, like when they like to wake up, whether they shower in the morning or at night, and when they like their coffee. Many communities can work around these preferences.",
          },
          {
            p: "Keep the familiar parts of life going. If your dad watched the evening news every night, set up the TV so he can. If your mom did a crossword with breakfast, bring the paper or a puzzle book.",
          },
        ],
      },
      {
        id: "visits",
        heading: "Visits and staying connected",
        blocks: [
          {
            p: "In the first weeks, regular visits help your parent feel secure. Short, frequent visits often work better than long, rare ones. Some families find it helps to visit at different times, so their parent learns that family keeps showing up.",
          },
          {
            ul: [
              "Join your parent for a meal in the dining room.",
              "Go to an activity together, like music or an exercise class.",
              "Take a walk around the grounds and say hello to neighbors.",
              "Set up a simple phone or video call schedule for family who live far away.",
              "Bring grandchildren or a family pet, if the community allows it.",
            ],
          },
          {
            p: "Some staff suggest giving a parent a little space in the first days to get to know people. Ask what they recommend for your parent. If your parent has dementia, see our guide on [visiting a loved one with dementia](/resources/visiting-a-loved-one-with-dementia).",
          },
        ],
      },
      {
        id: "activities",
        heading: "Getting involved",
        blocks: [
          {
            p: "Joining in is one of the best ways to settle in. Look at the activity calendar together and pick one or two things that match what your parent already enjoys, like gardening, cards, music, faith services or exercise. Ask staff if a resident ambassador or friendly neighbor can introduce your parent around.",
          },
          {
            p: "Don’t push too hard. Some people jump in right away. Others need a few weeks of watching first. Both are normal.",
          },
          {
            p: "Small roles can help too. Some residents like to greet new neighbors, help with a garden or lead a card game. Feeling useful is a big part of feeling at home.",
          },
        ],
      },
      {
        id: "adjustment-trouble",
        heading: "When to talk with staff",
        blocks: [
          {
            p: "Most people need time to adjust, and some sadness or homesickness early on is common. Talk with the staff, and your parent’s doctor if needed, if you notice any of these after the first few weeks:",
          },
          {
            ul: [
              "Your parent rarely leaves the apartment or skips meals.",
              "They are losing weight or not sleeping.",
              "They seem more confused than before the move.",
              "They are crying often, angry or saying they feel hopeless.",
              "They have had a fall, or you see new bruises.",
              "They tell you about problems with staff or other residents.",
            ],
          },
          {
            p: "Ask for a care plan meeting to talk through what you are seeing. Staff may adjust support, suggest activities or involve a doctor. Sometimes the right fit is a different level of care. Our guide on [assisted living vs. memory care](/resources/assisted-living-vs-memory-care-whats-the-difference) can help you think it through. Questions are welcome anytime from our [free care advisors](/request?type=advice).",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Falls and Fractures in Older Adults: Causes and Prevention (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/falls-and-falls-prevention/falls-and-fractures-older-adults-causes-and-prevention",
      },
      {
        label: "Preventing Falls at Home: Room by Room (National Institute on Aging)",
        url: "https://www.nia.nih.gov/health/falls-and-falls-prevention/preventing-falls-home-room-room",
      },
      {
        label: "Check for Safety: A Home Fall Prevention Checklist for Older Adults (CDC)",
        url: "https://www.cdc.gov/steadi/pdf/steadi-brochure-checkforsafety-508.pdf",
      },
      { label: "About Older Adult Fall Prevention (CDC)", url: "https://www.cdc.gov/falls/about/index.html" },
    ],
  },
];
