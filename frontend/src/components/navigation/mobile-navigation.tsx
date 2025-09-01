"use client";

import { Button } from "@/components/ui/button";
import { Clock, Globe } from "lucide-react";

type View = "home" | "converter" | "settings";

interface MobileNavigationProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function MobileNavigation({
  currentView,
  onViewChange,
}: MobileNavigationProps) {
  return (
    <nav className="md:hidden sticky bottom-0 inset-x-0 bg-card border-t border-border">
      <div className="flex items-center justify-around py-2">
        <Button
          variant={currentView === "home" ? "default" : "ghost"}
          size="sm"
          onClick={() => onViewChange("home")}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Globe className="h-5 w-5" />
          <span className="text-xs">Accueil</span>
        </Button>
        <Button
          variant={currentView === "converter" ? "default" : "ghost"}
          size="sm"
          onClick={() => onViewChange("converter")}
          className="flex flex-col items-center gap-1 h-auto py-2"
        >
          <Clock className="h-5 w-5" />
          <span className="text-xs">Convertir</span>
        </Button>
      </div>
    </nav>
  );
}
