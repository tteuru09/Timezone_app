"use client";

import { useAddPopup, useTimezoneRefetch } from "@/app/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Autocomplete } from "@/components/use/autocomplete";
import { ALL_TIMEZONES } from "@/lib/timezones";
import axios from "axios";
import { useRef, useState } from "react";
import { toast } from "sonner";

export function AddTimezoneDialog() {
  const { isAddOpen, onAddOpenChange } = useAddPopup();
  const { refetchTimezones } = useTimezoneRefetch();
  const [isLoading, setIsLoading] = useState(false);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const labelInput = form.elements.namedItem("label") as HTMLInputElement;
    const timezoneInput = form.elements.namedItem(
      "timezone"
    ) as HTMLInputElement;

    const label = labelInput?.value || "";
    const timezone = timezoneInput?.value || "";

    if (!label.trim() || !timezone) {
      toast.error("Veuillez remplir tous les champs requis.");
      return;
    }

    setIsLoading(true);

    try {
      await axios.post("/api/timezone", {
        label: label.trim(),
        zoneCode: timezone,
      });

      toast.success(`Le fuseau horaire "${label}" a été créé avec succès.`);

      // Reset form
      form.reset();
      onAddOpenChange();

      // Actualiser la liste des timezones sans recharger la page
      if (refetchTimezones) {
        refetchTimezones();
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout du fuseau horaire:", error);

      let errorMessage = "Une erreur inattendue s'est produite.";

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 400) {
          errorMessage =
            "Données invalides. Vérifiez les informations saisies.";
        } else if (status === 409) {
          errorMessage = "Ce fuseau horaire existe déjà.";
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
    <Dialog open={isAddOpen} onOpenChange={onAddOpenChange}>
      <DialogContent
        aria-describedby="Ajout fuseau horaire"
        className="sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle>Ajouter un fuseau horaire</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Libellé</Label>
            <Input
              name="label"
              id="label"
              required
              placeholder="Ex: Bureau Tokyo"
            />
          </div>
          <div className="space-y-2 w-full">
            <Label htmlFor="timezone">Fuseau horaire</Label>
            <input type="hidden" name="timezone" ref={hiddenInputRef} />
            <Autocomplete
              options={ALL_TIMEZONES}
              onValueChange={(value) => {
                if (hiddenInputRef.current) {
                  hiddenInputRef.current.value = value;
                }
              }}
              placeholder="Rechercher un fuseau horaire..."
              emptyMessage="Aucun fuseau horaire trouvé."
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => onAddOpenChange()}
              className="flex-1"
              disabled={isLoading}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? "Ajout en cours..." : "Ajouter"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
