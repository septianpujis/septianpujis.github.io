import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/component";

export default async function PrefixedLocaleHome({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomePage />;
}
