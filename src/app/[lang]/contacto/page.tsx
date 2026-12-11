import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactView } from "@/components/pages/ContactView";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).contact;
  return { title: meta.title, description: meta.description, alternates: { canonical: `/${lang}/contacto` }, openGraph: meta };
}

export default async function Page({ params }: PageProps<"/[lang]/contacto">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ContactView locale={lang} t={getDictionary(lang)} />;
}
