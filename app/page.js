import { Bridge, Footer, Hero, Navbar, Portfolio, Timeline } from "@/component";

import { buildProfilePageJsonLd, serializeJsonLd } from "./structured-data";

const PROFILE_PAGE_JSON_LD = serializeJsonLd(buildProfilePageJsonLd());

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: PROFILE_PAGE_JSON_LD }}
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
}
