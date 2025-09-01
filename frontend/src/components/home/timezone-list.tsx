import { useTimezoneRefetch } from "@/app/store";
import axios from "axios";
import { useEffect, useState } from "react";
import TimezoneCard from "../use/timezone-card";
import EmptyState from "./empty-state";
import ErrorState from "./error-state";
import LoadingState from "./loading-state";

export interface Timezone {
  id: string;
  label: string;
  zoneCode: string;
}

export function TimezoneList() {
  const [timezones, setTimezones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setRefetchTimezones } = useTimezoneRefetch();

  const fetchTimezones = () => {
    setLoading(true);
    setError(null);
    axios
      .get(`/api/timezone`, {
        headers: {},
      })
      .then((response) => {
        setTimezones(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTimezones();
    // Enregistrer la fonction de refetch dans le store Zustand
    setRefetchTimezones(fetchTimezones);
  }, [setRefetchTimezones]);

  // État de chargement amélioré
  if (loading) {
    return <LoadingState />;
  }

  // État d'erreur amélioré
  if (error) {
    return <ErrorState error={error} fetchTimezones={fetchTimezones} />;
  }

  // État vide amélioré
  if (timezones.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {timezones.map((timezone: Timezone) => (
        <TimezoneCard key={timezone.id} timezone={timezone} />
      ))}
    </div>
  );
}
