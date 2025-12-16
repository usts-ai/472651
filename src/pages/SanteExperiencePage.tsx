import React from "react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { HeroSection } from "../components/sections/HeroSection";
import { KpiSection } from "../components/sections/KpiSection";
import { UserJourneysSection } from "../components/sections/UserJourneysSection";
import { PrototypeStrip } from "../components/sections/PrototypeStrip";
import { HealthDashboardPreview } from "../components/sections/HealthDashboardPreview";
import { WorkflowSection } from "../components/sections/WorkflowSection";

export const SanteExperiencePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="pt-4">
        <HeroSection />
        <KpiSection />
        <UserJourneysSection />
        <PrototypeStrip />
        <HealthDashboardPreview />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
};

