// All text on the site. Edit here; photos go in /public.
export const profile = {
  name: "Farjana Easmin Mim",
  shortName: "Farjana Mim",
  role: "Digital Marketing Manager",
  location: "Mirpur, Dhaka, Bangladesh",
  phone: "+880 1323-481669",
  email: "yesminmim266@gmail.com",
  photo: "/farjana-easmin-mim.png",
  headline: "Marketing that makes a product easy to understand.",
  intro:
    "4+ years of combined experience across B2B machinery, smart home automation and lifestyle brands: campaigns, content and video.",
  about: [
    "I am a digital marketing manager with 4+ years of combined experience across B2B machinery, smart home automation and consumer and lifestyle brands.",
    "I work on campaign planning, content writing, video editing and online brand promotion. My B.Sc. in Computer Science and Engineering helps me on the technical side of digital work.",
    "My goal is a long-term leadership career in digital marketing, using campaign experience from several sectors to drive measurable brand growth.",
  ],
};

export const facts = [
  { value: "4+", label: "Years of combined experience" },
  { value: "3", label: "Organisations" },
  { value: "3", label: "Sectors" },
];

export const organisations = [
  "Trust Machinery Company Limited",
  "Automated Home Automation",
  "Glowin BD",
];

export const services = [
  {
    title: "Strategy and growth",
    icon: "target",
    description: "Planning what to say, to whom and where.",
    points: ["Digital marketing strategy", "Creative strategy", "Brand promotion", "Campaign execution"],
  },
  {
    title: "Content and media",
    icon: "pen",
    description: "Words, visuals and video for each campaign.",
    points: ["Content writing", "Marketing content creation", "Video editing", "Visual design"],
  },
  {
    title: "Social and paid",
    icon: "megaphone",
    description: "Reaching the audience and keeping them engaged.",
    points: ["Social media marketing", "Digital advertising", "Audience engagement"],
  },
  {
    title: "Technical foundation",
    icon: "code",
    description: "A computer science background behind the marketing.",
    points: ["B.Sc. in CSE", "Analytical mindset", "Web and digital tools"],
  },
];

export const experience = {
  title: "Digital Marketing Professional",
  period: "4+ years combined",
  points: [
    "Planned and ran multi-channel digital marketing aligned with brand positioning and commercial goals.",
    "Wrote social media copy, campaign concepts and promotional material for industrial, smart home and retail audiences.",
    "Edited marketing videos and creatives to improve viewer retention, product clarity and reach.",
    "Developed advertising material and supported brand awareness, engagement and promotional launches.",
  ],
};

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "European University of Bangladesh",
};

export const whatsapp = "https://wa.me/8801323481669";

export const tags = ["Content writing", "Video editing", "Visual design", "Brand promotion", "Campaign planning"];

export const approach = [
  { title: "Strategy", description: "I start with the product, who buys it and what the business needs to sell." },
  { title: "Content", description: "Then I write the copy, design the visuals and edit the video." },
  { title: "Promotion", description: "The campaign goes out on social media and paid ads." },
  { title: "Improvement", description: "I check how people respond and change the next round." },
];

export const faq = [
  {
    question: "Which industries have you worked in?",
    answer: "B2B machinery, smart home automation, and consumer and lifestyle brands.",
  },
  {
    question: "What kind of work do you handle?",
    answer: "Campaign planning, content writing, video editing, visual design, social media and digital advertising.",
  },
  {
    question: "What is your educational background?",
    answer: "A B.Sc. in Computer Science and Engineering from European University of Bangladesh.",
  },
  { question: "Where are you based?", answer: "Mirpur, Dhaka, Bangladesh." },
];

// Only add a client you have really worked with. Logos go in /public/clients.
export const clients = [
  { name: "Trust Machinery Company Limited", logo: "/clients/trust-machineries.webp", sector: "B2B machinery" },
  { name: "Automated Home Automation", logo: "/clients/automate.webp", sector: "Smart home automation" },
  { name: "Glowin BD", logo: "", sector: "Consumer and lifestyle" },
];

// Vercel provides the production domain (custom domain included) at build time.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

// Only reviews a client really gave and agreed to publish. The section shows once this has entries.
export const reviews: { text: string; name: string; company: string }[] = [];

export const industries = [
  { name: "B2B machinery", work: "Social media copy and promotional material that make industrial products clear to buyers." },
  { name: "Smart home automation", work: "Campaign ideas and edited videos that show what a smart home product does." },
  { name: "Consumer and lifestyle", work: "Creatives and promotional launches that build brand awareness with retail audiences." },
];
