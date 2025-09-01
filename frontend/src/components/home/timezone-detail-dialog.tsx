"use client";

import { useDetailPopup } from "@/app/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import axios from "axios";
import { Globe, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import TimeText from "../use/time-text";
import { Timezone } from "./timezone-list";

export function TimezoneDetailDialog() {
  const isOpen = useDetailPopup((state) => state.isDetailOpen);
  const idTz = useDetailPopup((state) => state.idDetailTz);
  const { onDetailOpenChange } = useDetailPopup();
  const [infoTz, setInfoTz] = useState({
    label: "",
    zoneCode: "",
    currentDate: "",
    isDaytime: true,
  });

  const updateTimeInfo = (timezone: Timezone) => {
    const now = new Date();

    const dateString = now.toLocaleDateString("fr-FR", {
      timeZone: timezone?.zoneCode,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const hour = Number.parseInt(
      now.toLocaleTimeString("en-US", {
        timeZone: timezone?.zoneCode,
        hour: "2-digit",
        hour12: false,
      })
    );

    setInfoTz({
      label: timezone.label,
      zoneCode: timezone.zoneCode,
      currentDate: dateString,
      isDaytime: hour >= 6 && hour < 18,
    });
  };

  useEffect(() => {
    if (!idTz || !isOpen) {
      return;
    }
    axios
      .get(`/api/timezone/${idTz}`)
      .then((response) => {
        updateTimeInfo(response.data);
      })
      .catch((e) => console.error(e));
  }, [idTz, isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onDetailOpenChange}>
      <DialogContent className="sm:max-w-md max-h-9/12 overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {infoTz.label}
          </DialogTitle>
          <Badge variant="secondary" className="block truncate max-w-full">
            {infoTz.zoneCode}
          </Badge>
        </DialogHeader>

        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-md capitalize font-bold text-center">
                  {infoTz.currentDate}
                </p>
                <TimeText time_zone={infoTz.zoneCode} />
                <div className="flex items-center justify-center gap-2">
                  {infoTz.isDaytime ? (
                    <Sun className="h-4 w-4 text-yellow-500" />
                  ) : (
                    <Moon className="h-4 w-4 text-blue-400" />
                  )}
                  <span className="text-sm text-muted-foreground">
                    {infoTz.isDaytime ? "Jour" : "Nuit"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
