// Content captured from https://headway.co/ on 2026-12-18.
const asset = (path: string) => `/sites/headway/${path}`;

export type Provider = {
  name: string;
  title: string;
  state: string;
  photo: string;
  href: string;
  specialties: string;
  specialtiesShort: string;
  quote: string;
  traits: string;
  availability: string;
  freeConsult?: boolean;
};

export const providers: Provider[] = [
  {
    name: "Dr. Andrea Carper",
    title: "Psychiatric Mental Health NP",
    state: "California",
    photo: asset("providers/andrea-carper.jpg"),
    href: "https://care.headway.co/providers/andrea-carper",
    specialties: "ADD/ADHD, OCD, Stress management, Anxiety, Bipolar disorder",
    specialtiesShort: "ADD/ADHD, OCD",
    quote:
      "“I combine evidence-based medication management with supportive therapeutic techniques, lifestyle considerations, and education so you can better understand your symptoms and feel confident in your treatment plan.”",
    traits: "Affirming, Open-minded, Warm",
    availability: "Available Sat, Dec 19",
  },
  {
    name: "Arch Jungers",
    title: "Psychiatric Mental Health NP",
    state: "California",
    photo: asset("providers/arch-jungers.jpg"),
    href: "https://care.headway.co/providers/arch-jungers-2",
    specialties: "ADD/ADHD, OCD, Stress management, Anxiety, Bipolar disorder",
    specialtiesShort: "ADD/ADHD, OCD",
    quote:
      "“Every treatment plan is practical, collaborative, and tailored to your life, built in a judgment-free space where you are genuinely heard.”",
    traits: "Creative, Solution-oriented, Warm",
    availability: "Available Fri, Dec 18",
  },
  {
    name: "Dr. Jacquelyn Rabouin",
    title: "Therapist",
    state: "California",
    photo: asset("providers/jacquelyn-rabouin.jpg"),
    href: "https://care.headway.co/providers/jacquelyn-rabouin",
    specialties: "ADD/ADHD, LGBTQIA+, Stress management, Anxiety, Depression",
    specialtiesShort: "ADD/ADHD, LGBTQIA+",
    quote:
      "“I specialize in supporting diverse populations through depression, anxiety, sexual and historical trauma, and chronic pain.”",
    traits: "Affirming, Empowering, Warm",
    availability: "Available Fri, Dec 18",
    freeConsult: true,
  },
  {
    name: "Beverly Glavan",
    title: "Psychiatric Mental Health NP",
    state: "California",
    photo: asset("providers/beverly-glavan.jpg"),
    href: "https://care.headway.co/providers/beverly-glavan-3",
    specialties: "ADD/ADHD, Stress management, Anxiety, Bipolar disorder +1 more",
    specialtiesShort: "ADD/ADHD, Stress management",
    quote:
      "“I take a warm, empathetic, and collaborative approach—working alongside you to build practical skills and lasting strategies.”",
    traits: "Empowering, Open-minded, Warm",
    availability: "Available Sat, Dec 19",
  },
  {
    name: "Candace Hernandez",
    title: "Therapist",
    state: "California",
    photo: asset("providers/candace-hernandez.jpg"),
    href: "https://care.headway.co/providers/candace-hernandez-2",
    specialties: "ADD/ADHD, Stress management, Anxiety, Depression +1 more",
    specialtiesShort: "ADD/ADHD, Stress management",
    quote:
      "“As a mom, I understand how easy it can be to put your own needs last when so much of your day is spent caring for others.”",
    traits: "Open-minded, Solution-oriented, Warm",
    availability: "Available Fri, Dec 18",
  },
  {
    name: "Shocka Heights",
    title: "Therapist",
    state: "California",
    photo: asset("providers/shocka-heights.jpg"),
    href: "https://care.headway.co/providers/shocka-heights",
    specialties: "ADD/ADHD, LGBTQIA+, Stress management, Anxiety, Depression",
    specialtiesShort: "ADD/ADHD, LGBTQIA+",
    quote:
      "“My therapeutic approach is rooted in trauma-informed care, cultural humility, community, joy, healing, and the belief that our stories deserve to be heard and honored.”",
    traits: "Affirming, Empowering, Warm",
    availability: "Available Fri, Dec 18",
    freeConsult: true,
  },
  {
    name: "Michael Herrera",
    title: "Therapist",
    state: "California",
    photo: asset("providers/michael-herrera.jpg"),
    href: "https://care.headway.co/providers/michael-herrera",
    specialties: "ADD/ADHD, LGBTQIA+, Stress management, Anxiety, Depression",
    specialtiesShort: "ADD/ADHD, LGBTQIA+",
    quote:
      "“I am warm, friendly, and passionate about my work. I am creative in techniques and I use humor to facilitate the exploration of concerns.”",
    traits: "Challenging, Humorous, Participatory",
    availability: "Available Sat, Dec 19",
  },
];

export const stats = [
  {
    value: "40M+",
    label: "sessions held",
    text: "Millions of meaningful care moments — connecting people to the personalized support they need.",
  },
  {
    value: "80K+",
    label: "licensed providers",
    text: "No matter what you’re facing, Headway helps you find a therapist or psychiatrist who’s ready to help.",
  },
  {
    value: "100+",
    label: "insurance plans",
    text: "Covered by the nation’s top insurance plans, expanding access to affordable mental health care.",
  },
];

export const testimonials = [
  {
    quote:
      "\"If you’re looking for a good therapist, Headway is awesome. You plug in your insurance info and it gives you a list of therapists who take your insurance. They also process all the payment and billing without you or your provider having to worry about it.\"",
    name: "Rachel Bouton",
    photo: asset("testimonials/rmbouton.webp"),
  },
  {
    quote:
      "\"I found my therapist through Headway and love her! I found trying to search via my insurance’s website to be v clunky and overall not great. Headway accepts insurance but they take out the hassle of search & payment so you focus on finding a good fit!\"",
    name: "Caiti Donovan",
    photo: asset("testimonials/caiti326.webp"),
  },
  {
    quote: "\"Woah, def recommend this for folks looking for therapists: Headway \"",
    name: "tikh",
    photo: asset("testimonials/tikhbana.webp"),
  },
  {
    quote: "\"I used Headway to find mine and it was much much easier than I anticipated!\"",
    name: "Sami Main, CLC",
    photo: asset("testimonials/samimain.webp"),
  },
  {
    quote: "\"If you’re in NYC, check out Headway quick, easy and friendly staff\"",
    name: "Nina Stepanov",
    photo: asset("testimonials/ninarstepanov.webp"),
  },
];

const av = (ids: string[]) => ids.map((id) => asset(`topics/avatars/${id}.webp`));

export const topics = [
  { title: "Managing stress", text: "Identifying and handling stressors within my life", image: "stress", issue: "stress", avatars: av(["21450", "27226", "18322", "24007"]) },
  { title: "Challenges with family", text: "Difficulties in my family relationships", image: "family-struggles", issue: "family", avatars: av(["3293", "9746", "16957", "25516"]) },
  { title: "Career-related anxiety", text: "Uncertainty and stress caused by my career", image: "career-anxiety", issue: "anxiety", avatars: av(["19611", "19616", "19617", "19638"]) },
  { title: "Feeling down or lacking motivation", text: "Feelings of sadness, indifference, or apathy", image: "feeling-down", issue: "depression", avatars: av(["25591", "26793", "21965", "20772"]) },
  { title: "Struggling to focus", text: "Concentration or commitment challenges in my day-to-day life", image: "struggle-with-focus", issue: "add_adhd", avatars: av(["17531", "17548", "17554", "17571"]) },
  { title: "Loss of someone I care for", text: "Coping with grief and loss", image: "recent-loss", issue: "bereavement", avatars: av(["20872", "20882", "20924", "20892"]) },
  { title: "Gender and/or sexual identity", text: "Challenges related to my gender and/or sexual identity", image: "gender-sexual-identity", issue: "lgbtq", avatars: av(["1902", "3050", "3060", "3064"]) },
  { title: "Divorce or separation in my life", text: "Emotions and stress in relationship changes", image: "divorce-separation", issue: "relationships", avatars: av(["17778", "17788", "17822", "17832"]) },
  { title: "Challenges with my personal relationships", text: "Difficulties in friendships and romantic relationships", image: "relationships", issue: "relationships", avatars: av(["19510", "19519", "19521", "19570"]) },
  { title: "Being a new parent", text: "Navigating the emotions and responsibility of parenthood", image: "recent-child", issue: "maternal", avatars: av(["16755", "16759", "16816", "16763"]) },
  { title: "Challenges with food and nourishment", text: "Support with disordered eating", image: "challenges-with-food", issue: "eating_disorders", avatars: av(["22814", "9272", "10396", "12039"]) },
].map((t) => ({
  ...t,
  image: asset(`topics/${t.image}.webp`),
  href: `https://care.headway.co/search?issues=${t.issue}`,
}));

export const insurers = [
  { name: "Aetna", color: "#7d3f98" },
  { name: "Anthem", color: "#0067a5" },
  { name: "Cigna", color: "#087aba" },
  { name: "Oxford", color: "#007cb6" },
  { name: "UnitedHealthcare", color: "#007cb6" },
  { name: "Oscar", color: "#2854a1" },
];

export const steps = [
  {
    title: "Find the right fit",
    text: "Share your preferences and we’ll filter through thousands of therapists and psychiatrists to find your matches.",
  },
  { title: "Get the in-network price", text: "Add your insurance details so we can estimate your cost." },
  {
    title: "Book your session",
    text: "Book right on Headway—we’ll handle everything from there. You’ll only be billed after your session.",
  },
];

export const insurancePlans = [
  "Aetna",
  "Anthem Blue Cross",
  "Blue Shield of California",
  "Cigna",
  "Kaiser Permanente",
  "Magellan",
  "Optum",
  "Oscar Health",
  "Oxford",
  "UnitedHealthcare",
];

const H = "https://headway.co";
export const footerColumns = [
  {
    title: "Find care",
    links: [
      ["Therapists", `${H}/therapists`],
      ["Psychiatrists", `${H}/psychiatrists`],
      ["By specialty", `${H}/therapists?key=all-specialties`],
      ["Online therapy", `${H}/therapists/online-therapy`],
      ["Therapy resources", `${H}/mental-health-resources`],
      ["Search providers", "https://care.headway.co/search"],
    ],
  },
  {
    title: "Providers",
    links: [
      ["Join Headway", `${H}/for-providers#get-started`],
      ["Provider portal", "https://sigmund.headway.co"],
      ["Refer provider", `${H}/for-providers/refer`],
      ["Provider resources", `${H}/resources`],
      ["Provider features", `${H}/for-providers`],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", `${H}/about-us`],
      ["Company blog", `${H}/blog`],
      ["Press", `${H}/press`],
      ["Careers", `${H}/careers`],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help center", "https://help.headway.co/hc/en-us"],
      ["Contact us", "https://care.headway.co/contact?tags=agora_footer_entrypoint"],
      ["For health plans", `${H}/for-health-plans`],
      ["Partner with us", "mailto:partnerships@headway.co"],
      ["Sitemap", `${H}/sitemap.xml`],
      ["FAQs", `${H}/frequently-asked-questions`],
    ],
  },
] as const;

export const legalLinks = [
  ["Terms of Service", `${H}/legal/terms`],
  ["Privacy Policy", `${H}/legal/privacy`],
  ["Supplemental Payment Terms", `${H}/legal/payment`],
  ["HIPAA Notice of Privacy Practices", `${H}/legal/privacy-practices`],
  ["CA Privacy Policy for Business Customers", `${H}/legal/ca-privacy`],
  ["Washington State Consumer Health Data Privacy Policy", `${H}/legal/wa-privacy`],
  ["Biometric Data Policy", `${H}/legal/biometric-data-policy`],
  ["Accessibility", `${H}/accessibility`],
  ["Vulnerability Disclosure", `${H}/vulnerability-disclosure`],
  ["Patient AI Chat Safety", `${H}/patient-ai-chat-safety`],
] as const;

export const menuGroups = [
  {
    title: "Find care",
    links: [
      ["Therapy", `${H}/therapists`],
      ["Psychiatry", `${H}/psychiatrists`],
      ["By specialty", `${H}/therapists?key=all-specialties`],
      ["Online therapy", `${H}/therapists/online-therapy`],
      ["Therapy resources", `${H}/mental-health-resources`],
    ],
  },
  {
    title: "For providers",
    links: [
      ["Learn more", `${H}/for-providers`],
      ["Join Headway", `${H}/for-providers#get-started`],
      ["Refer a provider, get $350", `${H}/for-providers/refer`],
      ["Provider portal", "https://sigmund.headway.co"],
      ["Provider resource center", `${H}/resources`],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", `${H}/about-us`],
      ["Company blog", `${H}/blog`],
      ["Press", `${H}/press`],
      ["Careers", `${H}/careers`],
    ],
  },
] as const;

export const images = {
  hero: asset("img/seated_therapy_session.jpg"),
  calculator: asset("img/Calculator.webp"),
  watering: asset("img/Watering.webp"),
  tea: asset("img/Tea.webp"),
  hiking: asset("img/Hiking.webp"),
  manOnChair: asset("img/manOnChairCoffee.webp"),
};
