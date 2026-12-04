export const siteConfig = {
  name: "Ben Wong",
  company: "Wongsworth Media Group Inc.",
  title: "Ben Wong | Wongsworth Media Group",
  description: "Ben Wong’s portfolio of independent products, media projects, and career milestones, from TwistedSifter to PNLVID and TokenChasers.",
  location: "Toronto, Canada",
  social: {
    linkedin: "https://linkedin.com/in/wongbm", // Update with your LinkedIn
    x: "https://x.com/Wongsworth", // Update with your X handle
    xHandle: "@Wongsworth", // Update with your X handle (with @)
    email: "ben@wongsworth.com", // Update with your email
  },
  url: "https://wongsworth.com",
  ogImage: "/og-image.png",
  keywords: [
    "professional timeline",
    "career milestones",
    "portfolio",
    "achievements",
    "Toronto",
    "professional experience",
  ],
  author: {
    name: "Ben Wong",
    url: "https://wongsworth.com",
  },
  creator: "Wongsworth",
  publisher: "Wongsworth",
  language: "en-US",
  locale: "en_US",
} as const;

export type SiteConfig = typeof siteConfig;
