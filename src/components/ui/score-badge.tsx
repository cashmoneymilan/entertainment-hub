import { cn } from "@/lib/utils";

export function ScoreBadge({ score }: { score: number | undefined }) {
  if (!score) return null;
  const val = score > 10 ? score : score * 10; // normalize: some APIs return 0-10, others 0-100
  const color =
    val >= 75
      ? "text-green-400 border-green-400/30"
      : val >= 50
        ? "text-yellow-400 border-yellow-400/30"
        : "text-red-400 border-red-400/30";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center size-8 rounded-full border text-[10px] font-bold",
        color
      )}
    >
      {score > 10 ? Math.round(score) : score.toFixed(1)}
    </span>
  );
}
