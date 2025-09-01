"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ALL_TIMEZONES } from "@/lib/timezones";
import axios from "axios";
import { Clock, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Autocomplete } from "../use/autocomplete";

type TimezoneConverted = {
  id: string;
  label: string;
  zoneCode: string;
  date: string;
  time: string;
};

export function TimeConverter() {
  const [convertedTimes, setConvertedTimes] = useState<TimezoneConverted[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    console.log("inTimeConverter");
    return console.log("outTimeConverter");
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const date = formData.get("date") as string;
    const time = formData.get("time") as string;
    const sourceTimezone = formData.get("timezone") as string;
    const sourceDateTime = `${date}T${time}`;

    if (!date || !time || !sourceTimezone) {
      toast.error("Veuillez remplir tous les champs requis.");
      return;
    }

    setIsLoading(true);

    try {
      const minDelay = new Promise((resolve) => setTimeout(resolve, 500));
      const apiCall = axios.get(
        `/api/timezone/convert?date_time=${sourceDateTime}&zone_code=${sourceTimezone}`
      );

      const [, response] = await Promise.all([minDelay, apiCall]);

      setConvertedTimes(response.data);

      toast.success(
        `Conversion réussie pour ${response.data.length} fuseau${
          response.data.length > 1 ? "x" : ""
        } horaire${response.data.length > 1 ? "s" : ""}.`
      );

      // Scroll vers les résultats après un petit délai
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (error) {
      console.error("Erreur lors de la conversion:", error);

      let errorMessage = "Une erreur inattendue s'est produite.";

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 400) {
          errorMessage =
            "Données invalides. Vérifiez la date, l'heure et le fuseau horaire.";
        } else if (status === 404) {
          errorMessage = "Fuseau horaire non trouvé.";
        } else if (status && status >= 500) {
          errorMessage = "Erreur du serveur. Veuillez réessayer plus tard.";
        } else if (error.code === "NETWORK_ERROR") {
          errorMessage =
            "Problème de connexion. Vérifiez votre connexion internet.";
        }
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 min-h-screen">
      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Heure source
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  name="date"
                  id="date"
                  type="date"
                  defaultValue={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Heure</Label>
                <Input
                  name="time"
                  id="time"
                  type="time"
                  defaultValue={new Date().toTimeString().slice(0, 5)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="source_timezone">Fuseau horaire source</Label>
              <input
                type="hidden"
                name="timezone"
                ref={hiddenInputRef}
                defaultValue="Europe/Paris"
              />
              <Autocomplete
                options={ALL_TIMEZONES}
                value="Europe/Paris"
                onValueChange={(value) => {
                  if (hiddenInputRef.current) {
                    hiddenInputRef.current.value = value;
                  }
                }}
                placeholder="Rechercher un fuseau horaire..."
                emptyMessage="Aucun fuseau horaire trouvé."
              />
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Conversion en cours...
                </>
              ) : (
                "Convertir"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div ref={resultsRef} className="space-y-4">
        <h3 className="text-lg font-semibold">Conversions</h3>

        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Conversion en cours...</span>
            </div>
          </div>
        )}

        {/* User's Custom Timezones */}
        {!isLoading && convertedTimes.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-muted-foreground">
              Mes fuseaux horaires
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {convertedTimes.map((tz, key) => (
                <Card key={key}>
                  <CardContent className="pt-4">
                    <div className="flex items-start flex-col gap-2 w-full">
                      <div className="flex items-start gap-2 flex-col max-w-11/12">
                        <span className="font-medium truncate w-full">
                          {tz.label}
                        </span>
                        <Badge
                          variant="secondary"
                          className="block truncate max-w-full "
                        >
                          {tz.zoneCode}
                        </Badge>
                      </div>
                      <div className="text-md text-muted-foreground">
                        {tz.date}
                      </div>
                      <div className="text-lg font-mono font-semibold text-primary">
                        {tz.time}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
