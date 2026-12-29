import {
  Bridge,
  Cta,
  Footer,
  Hero,
  Navbar,
  Portfolio,
  Timeline,
} from "@/component";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Bridge />
        <Timeline />
        <Portfolio />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
