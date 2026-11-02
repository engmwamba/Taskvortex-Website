import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Announcements } from "@/components/home/Announcements";
export const metadata: Metadata = { title: "Announcements" };
export default function BlogPage() { return <><PageHero label="LATEST ARTICLES" title="News and insights" description="Discover sample learning resources and editorial articles created for the demonstration site."/><Announcements standalone/></>; }
