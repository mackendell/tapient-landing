import Nav from "@/components/Nav";
import {
  Hero,
  Problem,
  Solution,
  WhyTapient,
  HowItWorks,
  Capabilities,
  Roadmap,
  UseCases,
  Community,
  FAQ,
  FinalCTA,
  Footer,
  ScrollReveal,
  BackToTop,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <WhyTapient />
        <HowItWorks />
        <Capabilities />
        <Roadmap />
        <UseCases />
        <Community />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
