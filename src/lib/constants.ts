export const siteConfig = {
  name: "Nahid Faraji",
  title: "Mobile Full Stack Engineer",
  description:
    "React Native developer building production mobile apps end-to-end — from Node.js APIs to polished iOS & Android experiences.",
  url: "https://nahid-faraji.vercel.app",
  email: "devfaraji@gmail.com",
  location: "Dhaka, Bangladesh",
  remoteAvailability:
    "Available for remote collaboration across US, UK, Europe, and APAC time zones.",
  availability: "Open to remote roles",
  image: "/nahid-faraji.png",
  links: {
    github: "https://github.com/Nahid570",
    linkedin: "https://www.linkedin.com/in/nahid-faraji",
    resume: "/nahid-faraji-resume.pdf",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
