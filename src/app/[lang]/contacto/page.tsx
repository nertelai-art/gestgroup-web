import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactView } from "@/components/pages/ContactView";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).contact;
  return pageMetadata("/contacto", lang, meta);
}

export default async function Page({ params }: PageProps<"/[lang]/contacto">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ContactView locale={lang} t={getDictionary(lang)} />;
}
