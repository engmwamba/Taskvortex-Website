import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AuthForm } from "@/components/forms/AuthForm";
export const metadata: Metadata = { title: "Register" };
export default function RegisterPage() { return <><PageHero label="GET STARTED" title="Create your profile" description="Take a first look at our future account registration experience. No real account or payment can be created here."/><section className="section bg-deep"><div className="shell"><AuthForm mode="register"/></div></section></>; }
