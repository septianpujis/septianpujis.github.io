import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { LocaleDocument } from "@/component";
import { buildMetadata } from "@/i18n/metadata";
import { PREFIXED_LOCALES } from "@/i18n/routing";

// Only the prefixed locales are exported here; the default locale lives in app/(default).
export const dynamicParams = false;

export function generateStaticParams() {
  return PREFIXED_LOCALES.map((locale) => ({ locale }));
}

export const generateMetadata = async ({ params }) => {
  const { locale } = await params;

  return buildMetadata({ locale });
};

export default async function PrefixedLocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(PREFIXED_LOCALES, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return <LocaleDocument locale={locale}>{children}</LocaleDocument>;
}
