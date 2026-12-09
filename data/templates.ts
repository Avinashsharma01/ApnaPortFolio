export const templates = [
  {
    slug: "architect",
    name: "Architect",
    category: "Architecture",
    audience: "Architecture & interiors",
    person: "Ananya Sharma",
    profession: "Architecture & spatial design",
    place: "Ahmedabad, India",
    description:
      "A quiet, image-led portfolio for spaces, materials and the thinking behind them.",
    work: "The Courtyard House",
    tagline: "Spaces for everyday life.",
    highlights: [
      "Full-width project galleries",
      "Concept and process notes",
      "Studio project index",
    ],
  },
  {
    slug: "creative",
    name: "Creative",
    category: "Design",
    audience: "Graphic design, fashion & photography",
    person: "Riya Sen",
    profession: "Visual designer",
    place: "Mumbai, India",
    description:
      "An expressive work wall for identities, campaigns and experiments in form.",
    work: "Paper Bloom",
    tagline: "Form, type & colour.",
    highlights: [
      "Graphic work wall",
      "Editorial project notes",
      "Creative discipline index",
    ],
  },
  {
    slug: "executive",
    name: "Executive",
    category: "Business",
    audience: "MBA, BBA & commerce",
    person: "Arjun Mehta",
    profession: "Strategy & operations",
    place: "Pune, India",
    description:
      "A composed business profile that gives case studies and leadership room to speak.",
    work: "The campus refill study",
    tagline: "Strategy in practice.",
    highlights: [
      "Business case studies",
      "Leadership and internship timeline",
      "Downloadable resume",
    ],
  },
  {
    slug: "marketer",
    name: "Marketer",
    category: "Marketing",
    audience: "Digital marketing, journalism & media",
    person: "Mira Nair",
    profession: "Campaign strategist",
    place: "Kochi, India",
    description:
      "A campaign playbook that pairs creative decisions with measurable outcomes.",
    work: "Second Read",
    tagline: "Ideas that travel.",
    highlights: [
      "Campaign breakdowns",
      "Demo results with context",
      "Channel and skill profiles",
    ],
  },
  {
    slug: "scholar",
    name: "Scholar",
    category: "Academic",
    audience: "Graduates, research & engineering",
    person: "Kabir Rao",
    profession: "Economics graduate",
    place: "Bengaluru, India",
    description:
      "An academic notebook for research questions, fieldwork and early achievements.",
    work: "Commuting to class",
    tagline: "Notes from the field.",
    highlights: [
      "Research abstracts",
      "Education and certificates",
      "Academic experience",
    ],
  },
] as const;
export type Template = (typeof templates)[number];
export const templateBySlug = (slug: string) =>
  templates.find((t) => t.slug === slug);
