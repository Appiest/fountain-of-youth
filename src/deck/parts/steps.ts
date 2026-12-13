/** A scene can have more beats than a list has steps. The last step then stays. */
export function atStep<Item>(items: Item[], step: number) {
  return items[Math.min(step, items.length - 1)];
}
