import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AuthForm } from "@/components/forms/AuthForm";
export const metadata: Metadata = { title: "Login" };
export default function LoginPage() { return <><PageHero label="MEMBER ACCESS" title="Login" description="A secure account experience is planned for launch. Explore the interface in demonstration mode."/><section className="section bg-deep"><div className="shell"><AuthForm mode="login"/></div></section></>; }
