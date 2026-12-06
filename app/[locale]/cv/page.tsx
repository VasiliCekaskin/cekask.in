import type { Metadata } from "next";
import { Cv } from "@/components/cv/Cv";
import { getContent } from "@/content";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale, type LocaleParams } from "@/i18n/params";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const cv = getContent(locale).cv;
  const title = locale === "de" ? "Lebenslauf" : "Curriculum vitae";
  return {
    title,
    description: cv.summary[0],
    ...pageMetadata(locale, { path: "/cv", title, description: cv.summary[0] }),
  };
}

export default async function CvPage({ params }: Props) {
  const locale = await getLocale(params);
  return <Cv locale={locale} />;
}
