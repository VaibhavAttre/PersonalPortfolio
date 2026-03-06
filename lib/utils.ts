export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function formatCategory(category: string) {
  return category.replace("-", " ");
}

export function clampHistoryIndex(index: number, length: number) {
  if (length === 0) {
    return -1;
  }

  return Math.max(-1, Math.min(index, length - 1));
}
