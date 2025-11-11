import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Solutions } from "@/components/sections/Solutions";
import { TierCards } from "@/components/sections/TierCards";
import { UseCases } from "@/components/sections/UseCases";
import { Datasets } from "@/components/sections/Datasets";
import { Enterprise } from "@/components/sections/Enterprise";
import { PhysicianCTA } from "@/components/sections/PhysicianCTA";
import { Footer } from "@/components/sections/Footer";
import { ScrollToTop } from "@/components/sections/ScrollToTop";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WhoWeAre />
        <Solutions />
        <TierCards />
        <UseCases />
        <Datasets />
        <Enterprise />
        <PhysicianCTA />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
