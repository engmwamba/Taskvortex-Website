import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { articles, formatArticleDate } from "@/data/articles";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(article => ({ slug: article.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  return { title: article?.title ?? "Article not found", description: article?.description };
}
export default async function BlogArticle({params}: Props) {
  const {slug} = await params;
  const article = articles.find(a=>a.slug===slug);
  if (!article) notFound();
  return <article className="section min-h-[75vh] bg-deep"><div className="shell max-w-[960px]"><Link href="/blog" className="inline-flex items-center gap-2 text-[13px] font-semibold text-cyan"><ArrowLeft size={17}/> Back to announcements</Link><div className="mt-8"><span className="eyebrow">{article.category} · Sample content</span><h1 className="mt-6 text-[35px] font-extrabold leading-tight tracking-tight sm:text-[50px]">{article.title}</h1><p className="mt-5 flex items-center gap-2 text-[13px] text-quiet"><CalendarDays size={15} className="text-cyan"/>{formatArticleDate(article.date)}</p><p className="mt-6 text-[17px] leading-8 text-quiet">{article.description}</p></div><div className="relative mt-10 aspect-[1.85] overflow-hidden rounded-[25px] border border-white/10"><Image src={article.image} alt={`${article.category} illustrative image`} fill sizes="(max-width: 960px) 100vw, 960px" className="object-cover" priority/></div><div className="mx-auto mt-10 max-w-[760px] space-y-6">{article.paragraphs.map(p=><p key={p} className="text-[16px] leading-9 text-[#cedcf0]">{p}</p>)}</div><div className="mt-12 border-t border-white/10 pt-7"><Link href="/blog" className="btn-outline"><ArrowLeft size={17}/> All Announcements</Link></div></div></article>;
}
