import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";

export default function ErrorState({
  error,
  fetchTimezones,
}: {
  error: string;
  fetchTimezones: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="mb-6">
        <AlertCircle className="h-16 w-16 text-red-500/50" />
      </div>
      <h3 className="text-lg font-medium mb-2 text-center">
        {"Oups ! Une erreur s'est produite"}
      </h3>
      <div className="text-xs text-red-600 bg-red-50 p-3 rounded-lg mb-6 font-mono">
        {error}
      </div>
      <Button onClick={fetchTimezones} variant="outline">
        <RefreshCw className="h-4 w-4 mr-2" />
        Réessayer
      </Button>
    </div>
  );
}
