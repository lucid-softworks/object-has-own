/** Check for an own property and narrow the object to contain that key. */
export function hasOwn<TKey extends PropertyKey>(
  object: object,
  key: TKey,
): object is Record<TKey, unknown> {
  return Object.hasOwn(object, key);
}
