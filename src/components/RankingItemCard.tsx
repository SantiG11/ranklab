import type { RankingItem } from "../features/templates/templateTypes";

type RankingItemCardProps = RankingItem & {
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export default function RankingItemCard({
  title,
  id,
  imageUrl,
  backgroundColor,
  isSelected,
  onSelect,
}: RankingItemCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={isSelected}
      style={{
        backgroundColor,
        backgroundImage: imageUrl ? `url("${imageUrl}")` : undefined,
      }}
      className={`aspect-square min-w-0 overflow-hidden border border-app-border bg-contain bg-center bg-no-repeat text-left transition duration-150 ease-out focus:relative focus:z-10 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset active:scale-[0.98] ${
        isSelected
          ? "relative z-10 border-brand bg-brand-soft ring-2 ring-inset ring-brand hover:border-brand-hover"
          : "bg-app-surface-elevated hover:relative hover:z-10 hover:border-app-border-soft hover:bg-app-surface hover:brightness-110"
      }`}
    >
      <div
        className={`flex h-full w-full justify-center p-2 ${
          imageUrl ? "items-end" : "items-center"
        }`}
      >
        <p
          className={`break-words text-center text-xs font-semibold leading-snug transition-colors sm:text-sm ${
            imageUrl || backgroundColor
              ? "rounded bg-black/70 px-2 py-1 text-white"
              : isSelected
                ? "text-text-main"
                : "text-text-soft"
          }`}
        >
          {title}
        </p>
      </div>
    </button>
  );
}
