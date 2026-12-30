import { getLocale } from "next-intl/server";

import { buildProfilePageJsonLd, serializeJsonLd } from "@/app/structured-data";
import { Bridge } from "../Bridge";
import { Footer } from "../Footer";
import { Hero } from "../Hero";
import { Navbar } from "../Navbar";
import { Portfolio } from "../Portfolio";
import { Timeline } from "../Timeline";

export const HomePage = async () => {
  const jsonLd = serializeJsonLd(
    await buildProfilePageJsonLd(await getLocale()),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Navbar />
      <main>
        <Hero />
        <Bridge />
        <Timeline />
        <Portfolio />
      </main>
      <Footer />
    </>
  );
};
