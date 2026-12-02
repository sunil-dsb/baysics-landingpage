export type Faq = { q: string; a: string };

export const landingFaqs: Faq[] = [
  {
    q: "How much does it cost?",
    a: "A one-time setup fee to build your first courses, then a monthly price per location. The pricing page has the details.",
  },
  {
    q: "What happens on the demo?",
    a: "A 30-minute video call. We show you baysics with one of your own recipes or processes, answer your questions and talk through setup. Nothing to prepare.",
  },
  {
    q: "How does setup work?",
    a: "We visit your restaurant, watch how shifts run and how your team prepares each dish, and turn that into training for each role. You can add more any time.",
  },
  {
    q: "Is it only for the kitchen?",
    a: "No. Servers, bar staff, hosts and managers each get training for their own role, from the same app.",
  },
  {
    q: "We only have one location. Is it too early?",
    a: "No. One location is the best place to start, and everything you set up carries over when you open the next one.",
  },
  {
    q: "Do you do scheduling and payroll?",
    a: "Not yet. Scheduling, attendance and payroll are coming soon. Today baysics is for recipes, procedures and training.",
  },
  {
    q: "What if my team won't use it?",
    a: "Each lesson takes a few minutes on their own phone, in English or Spanish, and only shows what their role needs. You see who has not started, so you can nudge them before service.",
  },
  {
    q: "Who can see our recipes?",
    a: "Only people you invite, and only what their role allows. Copying is blocked on recipe and procedure screens, and you can export everything any time.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "Why is there a setup fee?",
    a: "Setup is real work. We visit your restaurant, watch how your team works and build your first courses from it, so your team can train on day one.",
  },
  { q: "Do I pay for every team member?", a: "No. The monthly price is per location, not per person." },
  {
    q: "What if we have more than one location?",
    a: "Each extra location is added at the monthly price. The courses you already have carry over.",
  },
  { q: "Can we add our own courses later?", a: "Yes. Write new recipes and courses any time, or ask us to help." },
  { q: "Is there a contract?", a: "[To confirm: contract length and cancellation terms.]" },
];

export const demoFaqs: Faq[] = [
  {
    q: "What happens on the demo?",
    a: "A 30-minute video call. We show you baysics with one of your own recipes or processes, answer your questions and talk through setup and pricing.",
  },
  {
    q: "Do I need to prepare anything?",
    a: "No. If you like, bring one recipe or one routine your new hires always get wrong, and we will show it inside baysics.",
  },
  {
    q: "Who should join the call?",
    a: "The owner or the manager who trains new hires. Your chef or floor lead is welcome too.",
  },
  { q: "Is the demo free?", a: "Yes. There is no cost and no commitment." },
  { q: "Can I see it in Spanish?", a: "Yes. We can show every screen in English and Spanish on the call." },
  {
    q: "What happens after the demo?",
    a: "If it fits, we plan a visit to your restaurant to start setup. If not, that is fine too.",
  },
];

export type Problem = {
  role: string;
  photo: string;
  photoAlt: string;
  icon: "kitchen" | "server" | "bar" | "chart";
  tone: "peach" | "sky" | "butter" | "lime";
  problem: string;
  problemDetail: string;
  fix: string;
  fixDetail: string;
};

export const problems: Problem[] = [
  {
    role: "Kitchen staff",
    photo: "/images/role-kitchen.jpg",
    photoAlt: "A smiling line cook in a black chef jacket and cap",
    icon: "kitchen",
    tone: "peach",
    problem: "The recipe lives in one head",
    problemDetail: "When the owner is off, the food changes.",
    fix: "Every dish written once, with photos",
    fixDetail: "Step by step, so it’s the same plate on every shift.",
  },
  {
    role: "Servers",
    photo: "/images/role-server.jpg",
    photoAlt: "A smiling server in a dark apron",
    icon: "server",
    tone: "sky",
    problem: "Guests ask, servers guess",
    problemDetail: "Is the mole nut-free? Every server gives a different answer.",
    fix: "Dishes and allergens on every phone",
    fixDetail: "The right answer at every table.",
  },
  {
    role: "Bar and hosts",
    photo: "/images/role-bar.jpg",
    photoAlt: "A smiling bartender behind the bar",
    icon: "bar",
    tone: "butter",
    problem: "They learn from whoever’s on shift",
    problemDetail: "Each new hire picks up a different version of the job.",
    fix: "The same first week for every new hire",
    fixDetail: "Short lessons, a quiz and a finish line.",
  },
  {
    role: "Managers",
    photo: "/images/role-manager.jpg",
    photoAlt: "A smiling restaurant manager",
    icon: "chart",
    tone: "lime",
    problem: "Nobody knows who’s trained tonight",
    problemDetail: "You find out after a guest gets the wrong plate.",
    fix: "See who is ready before service",
    fixDetail: "Signed and passed, by person and role.",
  },
];

export type Screen = { label: string; src: string; alt: string };

export const desktopScreens = {
  procedures: { label: "Procedures", src: "/images/desk-procedures.jpg", alt: "The baysics procedures library on a laptop" },
  training: { label: "Training", src: "/images/desk-training.jpg", alt: "The baysics training screen on a laptop" },
  home: { label: "Home", src: "/images/desk-home.jpg", alt: "The baysics admin home on a laptop" },
  team: { label: "Team", src: "/images/desk-team.jpg", alt: "The baysics team overview on a laptop" },
} satisfies Record<string, Screen>;

export const phoneScreens = {
  procedures: { label: "Procedures", src: "/images/phone-procedures.jpg", alt: "Procedures on a phone" },
  training: { label: "Training", src: "/images/phone-training.jpg", alt: "Training on a phone" },
  home: { label: "Home", src: "/images/phone-home.jpg", alt: "baysics home on a phone" },
} satisfies Record<string, Screen>;

export type DesktopKey = keyof typeof desktopScreens;
export type PhoneKey = keyof typeof phoneScreens;

export const timeline = [
  {
    when: "Visit day",
    title: "We visit and watch",
    tone: "lavender",
    items: [
      "We watch real shifts, front and back of house",
      "We see how your team prepares each dish",
      "We collect your binders, files and checklists",
    ],
  },
  {
    when: "About a week later",
    title: "Your training goes live",
    tone: "sky",
    items: [
      "Recipes and courses built for each role",
      "Quizzes, policies and due dates set up",
      "Your team invited, in English or Spanish",
    ],
  },
  {
    when: "First month",
    title: "See the difference",
    tone: "lime",
    items: [
      "New hires ready before their first shift",
      "The same plate and service on every shift",
      "You see who is trained at a glance",
    ],
  },
] as const;

export const stats = [
  {
    value: "58,900",
    label: "restaurant and hospitality jobs open across Canada",
    source: "Statistics Canada, Job Vacancies, May 2026",
  },
  {
    value: "300%",
    label: "yearly turnover in some restaurant roles",
    source: "Restaurants Canada, Restaurant Outlook Survey",
  },
  {
    value: "80%",
    label: "of Canadians with food allergies pick restaurants by how safely they handle them",
    source: "Food Allergy Canada, Recipe for Success, 2024",
  },
];
