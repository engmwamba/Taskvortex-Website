import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WorkProcess } from "@/components/home/WorkProcess";
import { Steps } from "@/components/home/Steps";
import { WorkCards } from "@/components/home/WorkCards";
import { Pricing } from "@/components/home/Pricing";
import { Stats } from "@/components/home/Stats";
import { Faq } from "@/components/home/Faq";
import { Community } from "@/components/home/Community";
import { Announcements } from "@/components/home/Announcements";
import { Payments } from "@/components/home/Payments";
import { Newsletter } from "@/components/home/Newsletter";
export default function Home() {
  return <><Hero/><TrustStrip/><WorkProcess/><Steps/><WorkCards/><Pricing/><Stats/><Faq/><Community/><Announcements/><Payments/><Newsletter/></>;
}
