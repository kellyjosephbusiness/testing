import type { Faq } from "./data";

/** One page per care type. `care` matches the care-type names used in the listings data. */
export type CareTypeInfo = {
  slug: string;
  care: string;
  title: string;
  /** Page title for search results. Defaults to "Find {title}". */
  metaTitle?: string;
  /** Plural noun for counts, e.g. "assisted living communities". */
  noun: string;
  lede: string;
  what: string[];
  goodFit: string[];
  services: string[];
  paying: string[];
  /** Shown when the data has no or few listings of this type. */
  dataNote?: string;
  related: string[];
  /** Side-by-side comparison with the option families most often weigh against this one. */
  compare: { vs: string; vsHref: string; rows: [label: string, ours: string, theirs: string][]; oursFits: string; theirsFits: string };
  /** What to look for when choosing a provider. */
  lookFor: string[];
  /** Slugs of family guides in src/content/guides. */
  guides: string[];
  faqs: Faq[];
};

export const careTypePages: CareTypeInfo[] = [
  {
    slug: "assisted-living",
    care: "Assisted living",
    title: "Assisted living",
    noun: "assisted living communities",
    lede: "Help with everyday tasks like bathing, dressing and medications, in a home-like community with meals and activities.",
    what: [
      "Assisted living communities are for older adults who want to stay independent but need some daily help. Residents usually have a private or shared apartment, with staff available around the clock.",
      "States license and inspect assisted living, and the rules differ from state to state. Some states call it residential care, personal care homes or adult foster care.",
    ],
    goodFit: [
      "Needs help with a few daily activities, such as bathing, dressing or managing medications",
      "Doesn’t need round-the-clock nursing care",
      "Would benefit from meals, social activities and someone checking in",
      "Is no longer safe living alone, or the family caregiver needs support",
    ],
    services: ["Help with bathing, dressing and grooming", "Medication reminders or management", "Three meals a day", "Housekeeping and laundry", "Activities and outings", "24-hour staff and emergency call systems"],
    paying: [
      "Most families pay privately, from savings, income or the sale of a home.",
      "Medicare doesn’t pay for room and board in assisted living. Many state Medicaid programs help pay for the care part through waiver programs.",
      "Long-term care insurance and the VA’s Aid and Attendance pension can also help.",
    ],
    related: ["memory-care", "nursing-homes", "respite-care"],
    compare: {
      vs: "In-home care",
      vsHref: "/in-home-care",
      rows: [
        ["Where care happens", "In a community with private or shared apartments", "In your loved one’s own home"],
        ["Help available", "Staff on site around the clock", "Scheduled visits, from a few hours a week up to live-in"],
        ["Meals and housekeeping", "Included in the monthly fee", "Only if the caregiver is hired to do them"],
        ["Social life", "Built-in neighbors, activities and outings", "Depends on family, friends and local programs"],
        ["How you pay", "A monthly fee, usually paid privately", "By the hour, usually paid privately"],
      ],
      oursFits: "Assisted living tends to work well when someone needs help at unpredictable times, is lonely or isolated at home, or when keeping up a house has become too much. Having staff nearby day and night also gives family caregivers a break.",
      theirsFits: "In-home care can be the better fit when someone needs help for only part of the day, is strongly attached to their home, or lives with a spouse who can cover the rest. Costs rise quickly as the hours add up, so compare both once more than part-time help is needed.",
    },
    lookFor: [
      "A current state license, and recent inspection reports you can read",
      "How the community assesses care needs, and what each care level costs",
      "Who is on staff overnight, and how quickly they answer a call button",
      "What would lead the community to ask a resident to move out",
      "Whether residents look engaged, and whether the posted activities are actually happening",
    ],
    guides: ["questions-to-ask-on-a-senior-living-tour", "independent-assisted-or-memory-care", "reading-a-residency-agreement", "understanding-the-costs-of-senior-living"],
    faqs: [
      { q: "What’s the difference between assisted living and a nursing home?", a: ["Assisted living helps with daily activities in a residential setting. A nursing home provides 24-hour skilled nursing care from licensed nurses, for people with serious medical needs."] },
      { q: "Does Medicare pay for assisted living?", a: ["No. Medicare doesn’t cover room and board in assisted living. It may still cover medical services a resident receives, such as doctor visits or therapy. Ask your state’s Medicaid office about waiver programs."] },
      { q: "Can couples live together in assisted living?", a: ["Many communities offer shared apartments for couples, even when only one partner needs care. Ask each community about its rules and pricing."] },
    ],
  },
  {
    slug: "nursing-homes",
    care: "Skilled nursing",
    title: "Nursing homes",
    noun: "nursing homes",
    lede: "24-hour nursing care and rehabilitation, for short stays after a hospital visit or long-term care. Compare Medicare ratings, staffing and inspections.",
    what: [
      "Nursing homes, also called skilled nursing facilities, give round-the-clock care from licensed nurses. Many people stay for a few weeks of rehab after a hospital visit. Others live there long-term.",
      "Every nursing home that takes Medicare or Medicaid is inspected and rated by the Centers for Medicare & Medicaid Services. We show those star ratings, staffing levels and inspection results on each profile.",
    ],
    goodFit: [
      "Needs rehab such as physical therapy after surgery, a stroke or a fall",
      "Has complex medical needs that require nurses around the clock",
      "Needs help with most daily activities",
      "Can’t be cared for safely at home or in assisted living",
    ],
    services: ["24-hour nursing care", "Physical, occupational and speech therapy", "Wound care, IV therapy and medication management", "Help with all daily activities", "Meals and dietary plans", "Social work and discharge planning"],
    paying: [
      "Medicare Part A covers up to 100 days of skilled nursing care per benefit period after a qualifying hospital stay of at least three days. You pay a daily coinsurance after day 20.",
      "Medicare doesn’t cover long-term custodial care. Medicaid pays for long-term nursing home care for people who qualify.",
      "Private payment and long-term care insurance cover the rest.",
    ],
    related: ["assisted-living", "hospice", "memory-care"],
    compare: {
      vs: "Assisted living",
      vsHref: "/assisted-living",
      rows: [
        ["Level of care", "24-hour care from licensed nurses", "Help with daily activities, with staff on site"],
        ["Typical stay", "Short-term rehab or long-term care", "Long-term, as a home"],
        ["Oversight", "Federal and state rules, with Medicare star ratings", "State licensing; rules vary by state"],
        ["Medicare coverage", "Up to 100 days of skilled care after a qualifying hospital stay", "Doesn’t cover room and board"],
        ["Living space", "Usually a private or shared room", "Usually a private or shared apartment"],
      ],
      oursFits: "A nursing home is usually the right setting after a hospital stay that needs daily rehab, or when someone has medical needs that require a nurse around the clock, such as complex wound care or frequent medication changes.",
      theirsFits: "Assisted living may fit better when someone mostly needs help with bathing, dressing and medications, and wants more privacy and independence. Ask a doctor or hospital discharge planner which level of care they recommend.",
    },
    lookFor: [
      "The Medicare star rating, and the health inspection rating on its own",
      "Recent inspection results and any fines or penalties",
      "Nurse staffing hours per resident, and staff turnover",
      "How therapy is scheduled, and how often you’ll get updates on progress",
      "Whether the home accepts Medicaid if a long stay becomes likely",
    ],
    guides: ["does-medicare-cover-senior-living", "comparing-communities-side-by-side", "reading-a-residency-agreement", "questions-to-ask-on-a-senior-living-tour"],
    faqs: [
      { q: "What do the Medicare star ratings mean?", a: ["Medicare rates nursing homes from 1 to 5 stars based on health inspections, staffing and quality measures. A higher rating is better, but always visit and ask questions too."] },
      { q: "How long does Medicare pay for a nursing home?", a: ["Up to 100 days of skilled care per benefit period, after a qualifying hospital stay, and only while you need daily skilled care. Days 21 to 100 have a daily coinsurance."] },
      { q: "Where can I see inspection reports?", a: ["Each nursing home profile on our site shows recent inspection results and links to the full record on Medicare Care Compare."] },
    ],
  },
  {
    slug: "hospice",
    care: "Hospice care",
    title: "Hospice care",
    noun: "hospice providers",
    lede: "Comfort and support for people with a serious illness near the end of life, and for their families. Usually provided wherever the person lives.",
    what: [
      "Hospice focuses on comfort and quality of life rather than cure. A team of nurses, aides, social workers, chaplains and volunteers manages pain and symptoms and supports the whole family.",
      "Most hospice care happens at home, but hospice teams also visit people in nursing homes and assisted living. Some providers run inpatient hospice facilities.",
    ],
    goodFit: [
      "Has a serious illness and a doctor expects six months or less if it runs its usual course",
      "Has decided to focus on comfort rather than curative treatment",
      "Wants to spend their time at home or where they live now",
      "Family needs support, guidance and respite while caregiving",
    ],
    services: ["Pain and symptom management", "Nursing visits and a nurse on call 24/7", "Medical equipment and supplies related to the illness", "Help with personal care", "Emotional and spiritual support", "Grief support for the family"],
    paying: [
      "Medicare Part A covers hospice care for people who qualify, including medications and equipment related to the terminal illness. There’s usually little or no cost to the family.",
      "Medicaid and most private insurance plans also cover hospice.",
    ],
    related: ["nursing-homes", "respite-care", "assisted-living"],
    compare: {
      vs: "Nursing homes",
      vsHref: "/nursing-homes",
      rows: [
        ["Goal of care", "Comfort and quality of life, not a cure", "Rehab, recovery or ongoing medical care"],
        ["Where care happens", "Usually wherever the person lives, including a nursing home", "In the nursing home"],
        ["Who qualifies", "A doctor certifies a life expectancy of six months or less", "Based on medical and daily care needs"],
        ["Medicare coverage", "Covers hospice care related to the illness", "Up to 100 days of skilled care after a qualifying hospital stay"],
        ["Family support", "Includes emotional, spiritual and grief support", "Varies by facility"],
      ],
      oursFits: "Hospice tends to fit when treatment is no longer helping, or when someone decides to focus on comfort. Many families say they wish they had started sooner, since the support covers the whole family.",
      theirsFits: "A nursing home may be the right place when someone needs round-the-clock hands-on care that the family can’t provide at home. Hospice can still be provided there, alongside the nursing home’s own care.",
    },
    lookFor: [
      "Medicare certification, and the provider’s Care Compare results",
      "How quickly a nurse can visit after hours, and who answers the phone at night",
      "How often nurses, aides, social workers and chaplains will visit",
      "Whether they offer respite stays and inpatient care if symptoms get hard to manage",
      "What grief support the family gets afterward",
    ],
    guides: ["does-medicare-cover-senior-living", "caring-for-the-caregiver", "what-is-respite-care", "sharing-care-among-siblings"],
    faqs: [
      { q: "Does choosing hospice mean giving up?", a: ["No. Hospice shifts the goal to comfort and quality of life. People can leave hospice and return to curative treatment at any time."] },
      { q: "Can someone get hospice in assisted living or a nursing home?", a: ["Yes. Hospice teams visit wherever a person lives, including nursing homes and assisted living communities."] },
      { q: "How long can someone receive hospice?", a: ["As long as a doctor continues to certify that they qualify. Some people receive hospice for months."] },
    ],
  },
  {
    slug: "continuing-care",
    care: "Continuing care (CCRC)",
    title: "Continuing care communities",
    noun: "continuing care communities",
    lede: "Independent living, assisted living and nursing care on one campus, so residents can stay as their needs change.",
    what: [
      "Continuing care retirement communities (CCRCs), also called life plan communities, offer several levels of care in one place. Most residents move in while they’re independent and move to more care on the same campus if they need it.",
      "Many CCRCs charge an entry fee plus a monthly fee. Contracts vary a lot in what future care they include, so read them carefully.",
    ],
    goodFit: [
      "Is independent now and wants a plan for future care",
      "Wants to stay in one community as their needs change",
      "Couples with different care needs who want to stay close",
      "Can plan ahead financially for an entry fee",
    ],
    services: ["Independent living apartments or cottages", "Assisted living and memory care", "Skilled nursing and rehab", "Dining, fitness and wellness programs", "Activities, classes and outings", "Housekeeping and maintenance"],
    paying: [
      "Most CCRCs charge a one-time entry fee and a monthly fee. Some offer rental options with no entry fee.",
      "Contracts differ in how much future care is included and whether part of the entry fee is refundable. Have a lawyer or financial adviser review it.",
    ],
    related: ["independent-living", "assisted-living", "nursing-homes"],
    compare: {
      vs: "Independent living",
      vsHref: "/independent-living",
      rows: [
        ["Levels of care", "Independent living, assisted living and nursing care on one campus", "Independent living only"],
        ["If needs change", "Move to another level on the same campus", "Move to a new community"],
        ["Cost structure", "Usually an entry fee plus a monthly fee", "Usually a monthly rent"],
        ["Contract", "A long-term agreement, often with refund terms", "Usually a lease"],
        ["Planning ahead", "Plans for future care now", "Leaves future care decisions for later"],
      ],
      oursFits: "A continuing care community can fit people who want to plan for future care in one move, stay near their spouse if only one of them needs more help, and can afford the entry fee.",
      theirsFits: "Independent living may fit better for people who are healthy, want lower upfront costs or want flexibility to move later. Read any continuing care contract with an elder law attorney before signing.",
    },
    lookFor: [
      "Which type of contract is offered, and what it covers if care needs grow",
      "How much of the entry fee is refundable, and when",
      "How monthly fees have changed over recent years",
      "The community’s financial health; ask for audited financial statements",
      "Whether residents get priority for assisted living and nursing beds",
    ],
    guides: ["reading-a-residency-agreement", "budgeting-for-senior-living", "understanding-the-costs-of-senior-living", "downsizing-a-family-home"],
    faqs: [
      { q: "What’s a life plan community?", a: ["It’s another name for a continuing care retirement community, a campus that offers independent living, assisted living and nursing care."] },
      { q: "Is the entry fee refundable?", a: ["It depends on the contract. Some are partly refundable to you or your estate; others aren’t refundable after a set time. Ask for the details in writing."] },
    ],
  },
  {
    slug: "respite-care",
    care: "Respite care",
    title: "Respite care",
    noun: "respite care providers",
    lede: "Short-term care that gives family caregivers a break, for a few days or a few weeks.",
    what: [
      "Respite care is a short stay in a community, or temporary help at home, while a family caregiver rests, travels or recovers. It can also be a way to try a community before moving in.",
      "Many assisted living communities and nursing homes offer respite stays even when it isn’t listed in public records, so it’s worth asking communities near you.",
    ],
    goodFit: [
      "The usual caregiver needs a break, is traveling or is unwell",
      "Someone is recovering and needs extra help for a short time",
      "The family wants to try a community before a longer move",
    ],
    services: ["A furnished room for the length of the stay", "The same care and meals as other residents", "Medication help and personal care", "Activities and social time"],
    paying: [
      "Respite stays are usually paid privately, by the day.",
      "Medicare’s hospice benefit covers up to five days of inpatient respite at a time for people receiving hospice. Some state programs and long-term care insurance policies also help.",
    ],
    dataNote: "Only a small number of providers list respite care in public records. Many assisted living communities and nursing homes offer it, so ask them directly.",
    related: ["assisted-living", "nursing-homes", "hospice"],
    compare: {
      vs: "In-home care",
      vsHref: "/in-home-care",
      rows: [
        ["Purpose", "A short break for the family caregiver", "Ongoing help at home"],
        ["Length", "A few days to a few weeks", "As long as it’s needed"],
        ["Where care happens", "Usually in an assisted living community or nursing home", "In your loved one’s home"],
        ["What’s included", "Room, meals, care and activities during the stay", "The hours and tasks you arrange"],
        ["Also useful for", "Trying out a community before a move", "Keeping someone at home longer"],
      ],
      oursFits: "A respite stay fits when a family caregiver needs to travel, recover from their own illness, or just rest. It’s also a low-pressure way to see whether a community suits your loved one.",
      theirsFits: "In-home care may fit better when the break you need is a few hours a week, or when moving even briefly would upset your loved one. Adult day programs are another option for daytime breaks.",
    },
    lookFor: [
      "Whether the community has furnished rooms set aside for short stays",
      "The minimum stay, the daily rate and what it includes",
      "What medical forms and medication lists they need before move-in",
      "How they help a new resident settle in for a short stay",
      "Whether a respite stay can turn into a permanent move if it goes well",
    ],
    guides: ["what-is-respite-care", "caring-for-the-caregiver", "sharing-care-among-siblings", "hiring-in-home-help"],
    faqs: [
      { q: "How long can a respite stay be?", a: ["It varies. Many communities have a minimum of a few days and allow stays of up to a month or more."] },
      { q: "Do I need to book respite in advance?", a: ["Yes, when you can. Respite rooms depend on availability, so ask a few weeks ahead."] },
    ],
  },
  {
    slug: "independent-living",
    care: "Independent living",
    title: "Independent living",
    noun: "independent living communities",
    lede: "Apartments or cottages for active older adults, with meals, activities and maintenance taken care of. No personal care included.",
    what: [
      "Independent living communities offer private homes in a community built for older adults. Residents live on their own but get conveniences like dining, housekeeping, transportation and social activities.",
      "Independent living isn’t health care, so most states don’t license it. Residents can usually arrange home care services if they need some help.",
    ],
    goodFit: [
      "Is active and doesn’t need help with daily activities",
      "Wants less home maintenance and more social life",
      "Wants meals, activities and transportation close at hand",
    ],
    services: ["Private apartments or cottages", "Optional dining plans", "Housekeeping and maintenance", "Fitness classes and social events", "Scheduled transportation"],
    paying: ["Independent living is almost always paid privately, usually as monthly rent. Medicare and Medicaid don’t pay for it."],
    dataNote:
      "Because most states don’t license independent living, it doesn’t appear in the government records our listings come from. Continuing care communities include independent living, so start there.",
    related: ["continuing-care", "assisted-living"],
    compare: {
      vs: "Assisted living",
      vsHref: "/assisted-living",
      rows: [
        ["Who it’s for", "Active older adults who don’t need daily care", "People who need help with daily activities"],
        ["Care included", "None, though residents can hire home care", "Help with bathing, dressing and medications"],
        ["Licensing", "Usually not licensed as a care provider", "Licensed and inspected by the state"],
        ["What you get", "Apartment, maintenance, often meals and activities", "Apartment, meals, activities and personal care"],
        ["How you pay", "Monthly rent, paid privately", "A monthly fee, usually paid privately"],
      ],
      oursFits: "Independent living tends to suit people who are healthy but tired of home upkeep, want more neighbors and activities, or want to move once to a place with care options nearby.",
      theirsFits: "Assisted living fits better once someone needs regular help with bathing, dressing or medications, or is no longer safe alone at night. Many campuses offer both, which can make a later move easier.",
    },
    lookFor: [
      "What the monthly rent includes: meals, utilities, transportation, housekeeping",
      "How much rent has gone up in recent years",
      "Whether there’s assisted living or home care nearby if needs change",
      "The activity calendar, and whether residents actually use it",
      "Lease terms, including notice periods and fees to move out",
    ],
    guides: ["independent-assisted-or-memory-care", "downsizing-a-family-home", "making-a-new-apartment-feel-like-home", "budgeting-for-senior-living"],
    faqs: [
      { q: "What’s the difference between independent living and assisted living?", a: ["Independent living doesn’t include personal care. Assisted living adds help with daily activities like bathing, dressing and medications."] },
      { q: "Why don’t you list independent living communities?", a: ["Our listings come from state licensing and Medicare records, and independent living usually isn’t licensed. We list continuing care communities, which include independent living."] },
    ],
  },
  {
    slug: "memory-care",
    care: "Memory care",
    title: "Memory care",
    metaTitle: "Find memory care",
    noun: "memory care communities",
    lede: "Secure, structured care for people living with Alzheimer’s or another dementia, with staff trained to help them feel safe and calm.",
    what: [
      "Memory care is a type of long-term care for people with Alzheimer’s disease or other dementias. It’s often a secured wing of an assisted living community or nursing home, or a stand-alone community.",
      "Residents get help with daily activities, plus a calm setting, predictable routines, activities designed for people with memory loss, and doors and outdoor spaces built to prevent wandering. States set their own rules for dementia care, including staff training.",
    ],
    goodFit: [
      "Has been diagnosed with Alzheimer’s or another dementia",
      "Wanders, gets lost or isn’t safe alone at home",
      "Needs reminders or hands-on help with most daily activities",
      "Has changes in mood or behavior that are hard to manage at home",
      "Has a family caregiver who is worn out",
    ],
    services: ["Secured entrances, exits and outdoor spaces", "Help with bathing, dressing, eating and toileting", "Medication management", "Structured daily routines and memory-friendly activities", "Staff trained in dementia care", "Meals, housekeeping and laundry"],
    paying: [
      "Most families pay privately. Memory care usually costs more than standard assisted living because of extra staffing and security.",
      "Medicare doesn’t pay for room and board or ongoing personal care. Some state Medicaid programs help with the care portion, and long-term care insurance and VA benefits may help too.",
    ],
    related: ["assisted-living", "nursing-homes", "respite-care"],
    compare: {
      vs: "Assisted living",
      vsHref: "/assisted-living",
      rows: [
        ["Who it’s for", "People with Alzheimer’s or another dementia", "People who need some help with daily activities"],
        ["Security", "Secured doors and outdoor spaces to prevent wandering", "Residents usually come and go freely"],
        ["Staff", "Trained in dementia care, often with more staff per resident", "Trained in general personal care"],
        ["Daily life", "Structured routines and memory-focused activities", "More independent schedules and activities"],
        ["Cost", "Usually higher, because of staffing and security", "Usually lower"],
      ],
      oursFits: "Memory care tends to fit once someone with dementia is at risk of wandering, needs help with most daily tasks, or becomes anxious or confused in a busy setting. The calm, predictable routine is part of the care.",
      theirsFits: "Assisted living may still work in the early stages of dementia, when someone is mostly independent and safe. Ask whether the community has a memory care wing, so a later move is shorter.",
    },
    lookFor: [
      "How much dementia training staff get, and how often it’s refreshed",
      "How many care staff are on duty during the day and overnight",
      "How the community handles agitation, wandering and sundowning",
      "Whether outdoor spaces are secure and easy to reach",
      "How they’ll keep you updated, and how they handle changes in care needs",
    ],
    guides: ["how-to-choose-a-memory-care-community", "early-signs-of-dementia", "visiting-a-loved-one-with-dementia", "assisted-living-vs-memory-care-whats-the-difference"],
    faqs: [] = [
      {
        q: "What’s the difference between memory care and assisted living?",
        a: [
          "Memory care is a specialized form of assisted living for people with Alzheimer’s or other dementias, with secured spaces, structured routines and staff trained in dementia care.",
        ],
      },
      {
        q: "When is it time to consider memory care?",
        a: [
          "Families often consider memory care when safety becomes a concern at home, such as wandering, missed medication or caregiver burnout. Talk with your loved one’s doctor about their needs.",
        ],
      },
      {
        q: "How much does memory care cost?",
        a: ["Memory care usually costs more than assisted living because of extra staffing and security. Use our cost estimator for a typical range in your state."],
      },
      {
        q: "Can I look up a specific community by name?",
        a: ["Yes. Use the search icon at the top of the page to look up a community you already have in mind."],
      },
      {
        q: "Can family members visit often?",
        a: ["Most memory care communities welcome visits and many offer family support groups. Ask each community about its visiting policy."],
      },
    ],
  },
  {
    slug: "in-home-care",
    care: "In-home care",
    title: "In-home care",
    metaTitle: "In-home care near you",
    noun: "home health agencies",
    lede: "Caregivers and nurses who come to your loved one’s home, so they can stay safe and comfortable where they already live.",
    what: [
      "In-home care is support delivered where your loved one already lives. It can be skilled home health care, such as nursing and therapy ordered by a doctor, or non-medical help with bathing, dressing, meals and companionship.",
      "Care can be a few hours a week or around the clock, and it can change as needs change. Many families use it after a hospital stay, during recovery, or to give a family caregiver a break.",
    ],
    goodFit: [
      "Is safe at home with some help during the day",
      "Is recovering from surgery, illness or a hospital stay",
      "Wants to stay in a familiar place, near neighbors and routines",
      "Has a spouse or family member who covers the rest of the time",
    ],
    services: ["Skilled nursing and wound care", "Physical, occupational and speech therapy", "Help with bathing, dressing and mobility", "Meal preparation and light housekeeping", "Medication reminders", "Companionship, errands and transportation"],
    paying: [
      "Medicare covers part-time skilled home health care when a doctor orders it and your loved one is homebound. It doesn’t cover round-the-clock care or help that’s only with daily activities.",
      "Non-medical help is usually paid privately, by the hour. Medicaid programs in many states, long-term care insurance and VA benefits can help.",
    ],
    dataNote: "Our in-home care listings come from Medicare’s records of certified home health agencies, which provide skilled care ordered by a doctor. Some also offer personal care and companionship, so ask each agency what it provides.",
    related: ["assisted-living", "respite-care", "hospice"],
    compare: {
      vs: "Assisted living",
      vsHref: "/assisted-living",
      rows: [
        ["Setting", "Your loved one’s own home", "A private apartment or suite in a community"],
        ["Care hours", "Scheduled visits, from a few hours to 24/7", "Staff on site around the clock"],
        ["Social life", "Depends on family, friends and outings", "Daily activities, dining and events"],
        ["Cost", "Billed by the hour", "Monthly fee that includes housing and meals"],
      ],
      oursFits: "In-home care tends to work well when your loved one is safe at home with some help, wants to stay in a familiar place, or needs support for a short time after surgery or illness.",
      theirsFits: "A community may be a better fit when your loved one needs help at many times of day, feels isolated at home, or when round-the-clock in-home care would cost more than a monthly community fee.",
    },
    lookFor: [
      "Whether the agency is licensed in your state and, for skilled care, certified by Medicare",
      "How caregivers are screened, trained and supervised",
      "Who covers a shift if the regular caregiver is sick",
      "The hourly rate, any minimum hours, and what costs extra",
      "How care plans are set up and how often they’re reviewed",
    ],
    guides: ["hiring-in-home-help", "signs-it-may-be-time-for-more-support-at-home", "caring-for-the-caregiver", "does-medicare-cover-senior-living"],
    faqs: [
      { q: "What does in-home care include?", a: ["In-home care can include skilled nursing and therapy, plus help with bathing, dressing, meals, medication reminders, housekeeping, transportation and companionship. Ask each agency which services it offers."] },
      { q: "Does Medicare pay for in-home care?", a: ["Medicare may cover part-time skilled home health care when a doctor orders it and your loved one is homebound. It generally doesn’t cover ongoing help with daily activities. Medicaid, VA benefits and long-term care insurance may help in some cases."] },
      { q: "Is in-home care or assisted living right for us?", a: ["It depends on your loved one’s needs, safety at home and budget. Many families start with in-home care and move to a community later."] },
      { q: "How quickly can care start?", a: ["It depends on the agency and your area. Many can schedule an assessment within days. Ask about availability when you call."] },
    ],
  },

];

export const careTypeBySlug = new Map(careTypePages.map((c) => [c.slug, c]));
/** Where each care-type name in the data has its own page. */
export const careTypeHref: Record<string, string> = {
  ...Object.fromEntries(careTypePages.map((c) => [c.care, `/${c.slug}`])),
};
