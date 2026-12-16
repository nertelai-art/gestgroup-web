import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/pages/ServiceView";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const id = "gestmentoring";

export async function generateMetadata({ params }: PageProps<"/[lang]/gestmentoring">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).servicePages[id];
  return { title: meta.title, description: meta.description, alternates: { canonical: `/${lang}/${id}` }, openGraph: meta };
}

export default async function Page({ params }: PageProps<"/[lang]/gestmentoring">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ServiceView id={id} locale={lang} t={getDictionary(lang)} />;
}
