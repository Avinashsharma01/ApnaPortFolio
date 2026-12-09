export const site = {
  name: "ApnaPortFolio",
  company: "ApnaFoundry",
  origin: "https://apnafolio.apnafoundry.com",
  parent: "https://www.apnafoundry.com",
  tagline: "Your Career. Your Story. Your Website.",
  contactEmail: "",
  apnaCardStatus: "ApnaCard integration is planned.",
  renewal:
    "Renewal pricing and terms await confirmation. We’ll share them for your approval before accepting an order.",
};
export const nav = [
  ["Home", "/"],
  ["Templates", "/templates"],
  ["Who It’s For", "/#who-its-for"],
  ["How It Works", "/how-it-works"],
  ["Pricing", "/pricing"],
];
export const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 299,
    description: "A personal home for your first applications.",
    features: [
      "One-page portfolio",
      "Standard template",
      "Education and skills",
      "Downloadable resume",
      "Mobile-friendly design",
      "Hosting and ApnaPortFolio URL",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: 599,
    description: "Space for the projects behind your skills.",
    features: [
      "Everything in Starter",
      "Premium template collection",
      "Project and internship showcase",
      "Skills and certificates",
      "Portfolio QR code",
      "Two revisions",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 1299,
    description: "A personal design shaped around your work.",
    features: [
      "Everything in Professional",
      "Personalized design",
      "Advanced animations",
      "Resume optimization",
      "Custom domain setup assistance",
      "Priority support",
    ],
  },
];
export const price = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const steps = [
  [
    "Choose your design",
    "Explore the live portfolios and pick a layout that suits your work.",
  ],
  [
    "Share your information",
    "Prepare your resume, education, skills and the projects you want people to see.",
  ],
  [
    "We personalize your portfolio",
    "Once your order is agreed, our team shapes your material into a website.",
  ],
  [
    "Approve and publish",
    "Review the design, request your plan’s revisions and approve it for publishing.",
  ],
];
