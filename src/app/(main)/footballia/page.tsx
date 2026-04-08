"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";

const COMPETITIONS = [
  { name: "Champions League", slug: "champions-league" },
  { name: "World Cup", slug: "world-cup" },
  { name: "Euro", slug: "euro" },
  { name: "Copa América", slug: "copa-america" },
  { name: "Premier League", slug: "premier-league" },
  { name: "La Liga", slug: "liga-1-division" },
  { name: "Serie A", slug: "serie-a" },
  { name: "Bundesliga", slug: "bundesliga" },
  { name: "Ligue 1", slug: "ligue-1" },
  { name: "Europa League", slug: "europa-league" },
  { name: "Copa Libertadores", slug: "copa-libertadores" },
  { name: "Gold Cup", slug: "gold-cup" },
];

export default function FootballiaPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Footballia</h1>
      <p className="text-sm text-muted-foreground">
        Watch full historical football matches. Browse by competition.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {COMPETITIONS.map((comp) => (
          <Link
            key={comp.slug}
            href={`/footballia/${comp.slug}`}
            className="flex items-center gap-2 p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
          >
            <Trophy className="size-4 text-muted-foreground shrink-0" />
            <span className="text-xs font-medium">{comp.name}</span>
          </Link>
        ))}
      </div>
      <p className="text-[10px] text-muted-foreground">
        Note: Footballia requires account credentials in .env.local to access video content.
      </p>
    </div>
  );
}
