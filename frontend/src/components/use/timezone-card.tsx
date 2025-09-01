import { useDetailPopup, useEditPopup, useTimezoneRefetch } from "@/app/store";
import axios from "axios";
import { Edit, Eye, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Timezone } from "../home/timezone-list";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import TimeText from "./time-text";

export default function TimezoneCard({ timezone }: { timezone: Timezone }) {
  const { onDetailOpenChange, changeIdDetailTz } = useDetailPopup();
  const { setEditData } = useEditPopup();
  const { refetchTimezones } = useTimezoneRefetch();
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteTimezone = async () => {
    if (isDeleting) return; // Éviter les double-clics

    setIsDeleting(true);

    try {
      await axios.delete(`/api/timezone/${timezone.id}`);

      toast.success(
        `Le fuseau horaire "${timezone.label}" a été supprimé avec succès.`
      );

      // Actualiser la liste des timezones sans recharger la page
      if (refetchTimezones) {
        refetchTimezones();
      }
    } catch (error) {
      console.error("Erreur lors de la suppression du fuseau horaire:", error);

      let errorMessage = "Une erreur inattendue s'est produite.";

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 404) {
          errorMessage = "Fuseau horaire introuvable.";
        } else if (status === 403) {
          errorMessage =
            "Vous n'avez pas l'autorisation de supprimer ce fuseau horaire.";
        } else if (status && status >= 500) {
          errorMessage = "Erreur du serveur. Veuillez réessayer plus tard.";
        } else if (error.code === "NETWORK_ERROR") {
          errorMessage =
            "Problème de connexion. Vérifiez votre connexion internet.";
        }
      }

      toast.error(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <Card className="relative">
      <CardHeader className="flex flex-row gap-2 w-full">
        <div className="flex flex-col gap-2 max-w-9/12">
          <CardTitle className="text-lg truncate">{timezone.label}</CardTitle>
          <Badge variant="secondary" className="block truncate max-w-full">
            {timezone.zoneCode}
          </Badge>
        </div>
        <Button
          variant="destructive"
          size="sm"
          className="ml-auto self-start"
          onClick={deleteTimezone}
          disabled={isDeleting}
        >
          <span className="size-11 absolute top-1/2 left-1/2 -translate-1/2"></span>
          <Trash2 className={`h-4 w-4 ${isDeleting ? "animate-spin" : ""}`} />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-start justify-between flex-col">
          <div className="text-md text-muted-foreground">
            {new Date().toLocaleDateString("fr-FR", {
              timeZone: timezone.zoneCode,
              weekday: "short",
              day: "numeric",
              month: "short",
            })}
          </div>
          <TimeText time_zone={timezone.zoneCode} />
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex w-full justify-center items-center gap-5">
          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              size="sm"
              className="relative"
              onClick={() => {
                changeIdDetailTz(Number(timezone.id));
                onDetailOpenChange();
              }}
            >
              <span className="h-11 w-full absolute top-1/2 left-1/2 -translate-1/2"></span>
              <Eye className="h-4 w-4" />
              <span className="text-sm">Détails</span>
            </Button>
          </div>

          <Button
            variant="default"
            size="sm"
            className="relative"
            onClick={() => {
              setEditData(
                Number(timezone.id),
                timezone.label,
                timezone.zoneCode
              );
            }}
          >
            <span className="size-11 absolute top-1/2 left-1/2 -translate-1/2"></span>
            <Edit className="h-4 w-4" />
            <span className="text-sm">Modifier</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
