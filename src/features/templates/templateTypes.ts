export type RankingItem = {
  id: string;
  title: string;
  imageUrl?: string;
  backgroundColor?: string;
};

export type Tier = {
  id: string;
  name: string;
  color: string;
  items: RankingItem[];
};

export type Template = {
  id: string;
  title: string;
  description: string;
  category: string;
  tiers: Tier[];
  unrankedItems: RankingItem[];
};

export type PersistedRanking = {
  tiers: Tier[];
  unrankedItems: RankingItem[];
  rankingExplanation: string;
};
