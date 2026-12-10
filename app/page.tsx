import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { OverviewSection } from "./components/OverviewSection";
import { EmpathizeSection } from "./components/EmpathizeSection";
import { DefineSection } from "./components/DefineSection";
import { IdeateSection } from "./components/IdeateSection";
import { PrototypeSection } from "./components/PrototypeSection";
import { TestSection } from "./components/TestSection";
import { CreatorAndFooter } from "./components/CreatorAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <OverviewSection />
        <EmpathizeSection />
        <DefineSection />
        <IdeateSection />
        <PrototypeSection />
        <TestSection />
      </main>
      <CreatorAndFooter />
    </div>
  );
}
