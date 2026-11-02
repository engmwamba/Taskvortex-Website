import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Pricing } from "@/components/home/Pricing";
import { Faq } from "@/components/home/Faq";
export const metadata: Metadata = { title: "Membership Plans" };
export default function MembershipPage() { return <><PageHero label="MEMBERSHIP" title="Plans for every stage" description="Compare four sample membership experiences. These are editable demonstrations, not available subscriptions."/><Pricing standalone/><Faq standalone/></>; }
