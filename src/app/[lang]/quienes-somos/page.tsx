import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutView } from "@/components/pages/AboutView";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/quienes-somos">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).about;
  return { title: meta.title, description: meta.description, alternates: { canonical: `/${lang}/quienes-somos` }, openGraph: meta };
}

export default async function Page({ params }: PageProps<"/[lang]/quienes-somos">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <AboutView locale={lang} t={getDictionary(lang)} />;
}
