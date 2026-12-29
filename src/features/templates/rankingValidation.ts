import type { PersistedRanking, RankingItem, Tier } from "./templateTypes";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isRankingItem(value: unknown): value is RankingItem {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    (value.imageUrl === undefined || typeof value.imageUrl === "string") &&
    (value.backgroundColor === undefined ||
      typeof value.backgroundColor === "string")
  );
}

function isTier(value: unknown): value is Tier {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.color === "string" &&
    Array.isArray(value.items) &&
    value.items.every((item) => isRankingItem(item))
  );
}

type RankingLayout = Pick<PersistedRanking, "tiers" | "unrankedItems">;

function isRankingLayout(value: unknown): value is RankingLayout {
  if (!isRecord(value)) return false;

  return (
    Array.isArray(value.tiers) &&
    value.tiers.length >= 2 &&
    value.tiers.every(isTier) &&
    Array.isArray(value.unrankedItems) &&
    value.unrankedItems.every(isRankingItem)
  );
}

export function recoverPersistedRanking(
  value: unknown,
  fallback: RankingLayout,
): PersistedRanking {
  const rankingToUse = isRankingLayout(value) ? value : fallback;

  const rankingExplanation =
    isRecord(value) && typeof value.rankingExplanation === "string"
      ? value.rankingExplanation
      : "";

  return {
    tiers: rankingToUse.tiers,
    unrankedItems: rankingToUse.unrankedItems,
    rankingExplanation,
  };
}
