export const CATEGORIES = [
  "炸物",
  "飲料",
  "小吃",
  "甜點",
  "燒烤",
  "湯品",
  "滷味",
  "海鮮",
  "素食",
  "異國料理",
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  炸物: "🍗",
  飲料: "🥤",
  小吃: "🍜",
  甜點: "🍰",
  燒烤: "🍢",
  湯品: "🍲",
  滷味: "🥩",
  海鮮: "🦐",
  素食: "🥗",
  異國料理: "🌮",
};

// Mirrors PHP's mb_substr($str, 0, n) + '...' truncation (code-point safe).
export function truncate(str: string | null | undefined, n: number): string {
  if (!str) return "";
  const chars = Array.from(str);
  return chars.length > n ? chars.slice(0, n).join("") + "..." : str;
}
