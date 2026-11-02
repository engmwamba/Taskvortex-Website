import { AudioLines, BadgeCheck, ClipboardCheck, FileCheck2, FileSpreadsheet, Headphones, IdCard, Layers, MailCheck, PenLine, SearchCheck, ShieldCheck, UploadCloud, UserRoundPlus, WalletCards, Zap } from "lucide-react";

export const workCategories = [
  { id: "transcription", number: "01", title: "Transcription Writing", slug: "transcription-writing", description: "Convert audio and video recordings into accurate written transcripts.", extended: "Work with clear instructions, accurately capture spoken content, and submit a polished transcript for review.", image: "/images/transcription.webp", icon: Headphones },
  { id: "standards", number: "02", title: "Transcription Standards", slug: "transcription-standards", description: "Learn formatting, timestamps, proofreading, and accuracy requirements.", extended: "Follow the requested formatting, label speakers, review time stamps, and proofread before submitting.", image: "/images/standards.webp", icon: AudioLines },
  { id: "entry", number: "03", title: "Data Entry", slug: "data-entry", description: "Complete structured typing, document digitization, spreadsheet, and information management tasks.", extended: "Organize structured records, check details and maintain consistency across spreadsheets or digital forms.", image: "/images/data-entry.webp", icon: FileSpreadsheet },
  { id: "quality", number: "04", title: "Quality Assurance", slug: "quality-assurance", description: "Understand how submitted work is evaluated and approved.", extended: "Use a simple quality checklist and check your work against the assignment brief before review.", image: "/images/quality-assurance.webp", icon: ClipboardCheck },
];

export const processSteps = [
  { number: "01", title: "Register Account", description: "Create your profile to begin exploring the platform.", icon: UserRoundPlus },
  { number: "02", title: "Verify Email", description: "Confirm your email address when verification is enabled.", icon: MailCheck },
  { number: "03", title: "Complete Identity Verification", description: "Follow secure identity checks once an approved system is connected.", icon: IdCard },
  { number: "04", title: "Activate Your Account", description: "Complete any required onboarding before applying for work.", icon: BadgeCheck },
  { number: "05", title: "Explore Available Assignments", description: "Find work that matches your skills and schedule.", icon: SearchCheck },
  { number: "06", title: "Submit Completed Work", description: "Upload your finished assignment for quality review.", icon: UploadCloud },
];

export const trustItems = [
  { title: "Work-based payments", subtitle: "For approved completed jobs", icon: FileCheck2 },
  { title: "Flexible assignments", subtitle: "Work at your own pace", icon: Zap },
  { title: "Profile verification", subtitle: "Designed for accountable work", icon: ShieldCheck },
  { title: "Withdrawal access", subtitle: "When payments are enabled", icon: WalletCards },
];

export const faqs = [
  { question: "How do I register an account?", answer: "Select Register, provide your contact details and create a strong password. This demonstration validates inputs locally but does not create a real account until secure authentication is integrated." },
  { question: "What kinds of jobs will be available?", answer: "The planned categories include audio transcription, document typing, structured data entry, and quality review. Availability, rates and eligibility will be displayed only after a verified job-management system is connected." },
  { question: "How does membership activation work?", answer: "The four tiers shown are sample configurations, not offers for sale. Membership activation will require published terms, verified benefits and an authorized backend. No activation fees are collected here." },
  { question: "How do I submit completed work?", answer: "Once assignments become live, you will follow a task brief, upload or enter the required deliverable, and submit it for review. The sample jobs page currently demonstrates the intended workflow only." },
  { question: "How are payments and withdrawals handled?", answer: "Payments are not active in this demonstration. Before launch, the platform should publish supported providers, exact payout rules, fees and processing times, and provide transaction history and support channels." },
  { question: "Can I upgrade my membership?", answer: "The proposed plan selector can support upgrades later. Upgrade paths, price differences and entitlements will be disclosed when commercial terms are finalized; no plan purchase can occur in this demo." },
];

export const demoStats = [
  { title: "Registered Members", value: 1200, suffix: "+", icon: UserRoundPlus },
  { title: "Completed Jobs", value: 3480, suffix: "+", icon: Layers },
  { title: "Approved Assignments", value: 3192, suffix: "+", icon: ClipboardCheck },
  { title: "Processed Withdrawals", value: 890, suffix: "+", icon: WalletCards },
];
