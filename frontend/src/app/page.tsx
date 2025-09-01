"use client";

import { DesktopHeader } from "@/components/navigation/desktop-header";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { ConverterView } from "@/components/views/converter-view";
import { HomeView } from "@/components/views/home-view";
import { useEffect, useState } from "react";

type View = "home" | "converter" | "settings";

export default function HomePage() {
  const [currentView, setCurrentView] = useState<View>("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <HomeView />;
      case "converter":
        return <ConverterView />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background relative w-full">
      <DesktopHeader currentView={currentView} onViewChange={setCurrentView} />

      <main className="p-4 md:px-6 md:py-8">{renderView()}</main>

      <MobileNavigation
        currentView={currentView}
        onViewChange={setCurrentView}
      />
    </div>
  );
}
