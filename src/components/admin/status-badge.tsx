import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-300",
  read: "bg-sky-100 text-sky-900 border-sky-300",
  handled: "bg-emerald-100 text-emerald-900 border-emerald-300",
  published: "bg-emerald-100 text-emerald-900 border-emerald-300",
  draft: "bg-slate-100 text-slate-700 border-slate-300",
  service_request: "bg-indigo-100 text-indigo-900 border-indigo-300",
  contact: "bg-slate-100 text-slate-800 border-slate-300",
};

const labels: Record<string, string> = {
  new: "New",
  read: "Read",
  handled: "Handled",
  published: "Published",
  draft: "Draft",
  service_request: "Service request",
  contact: "Contact",
};

export function StatusBadge({ value, className }: { value: string; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", styles[value], className)}>
      {labels[value] ?? value}
    </Badge>
  );
}
