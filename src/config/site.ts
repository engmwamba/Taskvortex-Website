/** All commercial claims, branding, and public contact details are controlled here. */
export const site = {
  name: "YOUR BRAND",
  initials: "YB",
  tagline: "A better way to work online",
  description: "Explore flexible online assignments, build your skills, and submit work in one convenient space.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "support@example.com", // replace before launch
  contactConfigured: false,
  socialLinks: [] as { name: string; url: string }[],
  // Never silently enable these without functioning, audited backends.
  capabilities: { authentication: false, payments: false, jobs: false, newsletter: false, contact: false },
} as const;
