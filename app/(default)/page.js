import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/component";
import { routing } from "@/i18n/routing";

export default function DefaultLocaleHome() {
  setRequestLocale(routing.defaultLocale);

  return <HomePage />;
}
