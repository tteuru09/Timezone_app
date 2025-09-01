const timeZones = Intl.supportedValuesOf("timeZone");

export interface TimezoneOption {
  value: string;
  label: string;
}

// Fonction pour formater le nom du fuseau horaire
function formatTimezone(timezone: string): string {
  const parts = timezone.split("/");
  if (parts.length === 2) {
    const region = parts[0];
    const city = parts[1].replace(/_/g, " ");

    try {
      // Obtenir le décalage UTC actuel avec date-fns-tz
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en", {
        timeZone: timezone,
        timeZoneName: "short",
      });
      const offset =
        formatter
          .formatToParts(now)
          .find((part) => part.type === "timeZoneName")?.value || "";

      return `${city} (${region}) - ${offset}`;
    } catch {
      return `${city} (${region})`;
    }
  }
  return timezone;
}

// Générer tous les fuseaux horaires disponibles avec date-fns-tz
export const ALL_TIMEZONES: TimezoneOption[] = timeZones
  .map((tz) => ({
    value: tz,
    label: formatTimezone(tz),
  }))
  .sort((a, b) => a.label.localeCompare(b.label, "fr"));
