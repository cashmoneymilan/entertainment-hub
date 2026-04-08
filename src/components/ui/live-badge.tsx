export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-semibold text-red-400 uppercase tracking-wider">
      <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
      Live
    </span>
  );
}
