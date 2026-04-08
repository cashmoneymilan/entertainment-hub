import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function SectionHeader({
  title,
  href,
}: {
  title: string;
  href?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-xs text-muted-foreground hover:text-primary flex items-center gap-0.5 transition-colors"
        >
          View all
          <ChevronRight className="size-3" />
        </Link>
      )}
    </div>
  );
}
