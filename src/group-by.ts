/** Group array items by a derived key. */
export function groupBy<T, K extends string>(
  items: T[],
  key: (item: T) => K,
): Record<K, T[]> {
  throw new Error("not implemented");
}
