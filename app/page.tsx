import { Hero } from "@/components/Hero";
import { ModelShowcase } from "@/components/ModelShowcase";
import { PerformanceSection } from "@/components/PerformanceSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { IntegrationSection } from "@/components/IntegrationSection";
import { RoadmapSection } from "@/components/RoadmapSection";
import { FAQSection } from "@/components/FAQSection";
import { ClosingSection } from "@/components/ClosingSection";

export default function Page() {
  return (
    <main>
      <div className="container stack">
        <Hero />
        <ModelShowcase />
        <PerformanceSection />
        <ArchitectureSection />
        <IntegrationSection />
        <RoadmapSection />
        <FAQSection />
        <ClosingSection />
      </div>
    </main>
  );
}
