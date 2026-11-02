import type { ReactNode } from "react";
export function SectionHeading({ label, title, description, center = false, light = false, children }: { label: string; title: string; description?: string; center?: boolean; light?: boolean; children?: ReactNode }) {
  return <div className={`${center ? "mx-auto max-w-[660px] text-center" : "max-w-[680px]"} mb-10 sm:mb-12`}><span className="eyebrow">{label}</span><h2 className={`section-title mt-5 ${light ? "text-[#0b1740]" : "text-white"}`}>{title}</h2>{description && <p className={`mt-4 text-[15px] leading-7 ${light ? "text-[#4a5c79]" : "text-quiet"}`}>{description}</p>}{children}</div>;
}
