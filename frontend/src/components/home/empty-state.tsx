import { Globe } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="mb-6">
        <Globe className="h-16 w-16 text-muted-foreground/50" />
      </div>
      <h3 className="text-lg font-medium mb-2 text-center">
        Aucun fuseau horaire configuré
      </h3>
    </div>
  );
}
