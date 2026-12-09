export const personalFields = [
  {
    id: "name",
    label: "Full name",
    required: true,
    type: "text",
    auto: "name",
  },
  { id: "email", label: "Email", required: true, type: "email", auto: "email" },
  {
    id: "phone",
    label: "Phone number",
    required: false,
    type: "tel",
    auto: "tel",
  },
  { id: "course", label: "Profession or course", required: true, type: "text" },
  {
    id: "college",
    label: "College or university",
    required: true,
    type: "text",
  },
] as const;
export const portfolioFields = [
  {
    id: "headline",
    label: "Professional headline",
    required: true,
    hint: "For example, Architecture student exploring climate-responsive spaces.",
  },
  { id: "about", label: "About me", required: true },
  { id: "skills", label: "Skills", required: true },
  { id: "education", label: "Education", required: true },
  { id: "internship", label: "Internship experience", required: false },
  { id: "projects", label: "Project information", required: false },
  {
    id: "social",
    label: "Professional links",
    required: false,
    hint: "One complete https:// link per line.",
  },
] as const;
export const documentFields = [
  { id: "resume", label: "Resume", accept: ".pdf,.doc,.docx", multiple: false },
  {
    id: "photo",
    label: "Profile photograph",
    accept: "image/*",
    multiple: false,
  },
  {
    id: "certificates",
    label: "Certificates",
    accept: "image/*,.pdf",
    multiple: true,
  },
  { id: "images", label: "Project images", accept: "image/*", multiple: true },
] as const;
