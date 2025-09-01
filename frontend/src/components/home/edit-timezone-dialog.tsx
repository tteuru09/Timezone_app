"use client";

import { useEditPopup, useTimezoneRefetch } from "@/app/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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

export function EditTimezoneDialog() {
  const { isEditOpen, labelEdit, zoneCodeEdit, idEditTz, onEditOpenChange } =
    useEditPopup();
  const { refetchTimezones } = useTimezoneRefetch();
  const [isLoading, setIsLoading] = useState(false);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const elements = e.target as HTMLFormElement;
    const labelInput = elements.elements.namedItem("label") as HTMLInputElement;
    const timezoneInput = elements.elements.namedItem(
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
      await axios.put(`/api/timezone/${idEditTz}`, {
        label: label.trim(),
        zoneCode: timezone,
      });

      toast.success(`Le fuseau horaire "${label}" a été modifié avec succès.`);

      onEditOpenChange();

      // Actualiser la liste des timezones sans recharger la page
      if (refetchTimezones) {
        refetchTimezones();
      }
    } catch (error) {
      console.error("Erreur lors de la modification du fuseau horaire:", error);

      let errorMessage = "Une erreur inattendue s'est produite.";

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 400) {
          errorMessage =
            "Données invalides. Vérifiez les informations saisies.";
        } else if (status === 404) {
          errorMessage = "Fuseau horaire introuvable.";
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
    <Dialog open={isEditOpen} onOpenChange={onEditOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Modifier le fuseau horaire</DialogTitle>
          <DialogDescription>
            Modifiez le libellé et le fuseau horaire de votre région.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-label">Libellé</Label>
            <Input
              name="label"
              id="edit-label"
              placeholder="Ex: Bureau Tokyo"
              defaultValue={labelEdit}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-timezone">Fuseau horaire</Label>
            <input
              type="hidden"
              name="timezone"
              defaultValue={zoneCodeEdit}
              ref={hiddenInputRef}
            />
            <Autocomplete
              options={ALL_TIMEZONES}
              value={zoneCodeEdit}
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
              onClick={() => onEditOpenChange()}
              className="flex-1"
              disabled={isLoading}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1" disabled={isLoading}>
              {isLoading ? "Modification en cours..." : "Sauvegarder"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
