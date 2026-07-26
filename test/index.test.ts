import { describe, expect, expectTypeOf, it } from "vitest";

import { hasOwn } from "../src/index.js";

describe("hasOwn", () => {
  it("accepts own string and symbol properties but rejects inherited ones", () => {
    const symbol = Symbol("value");
    const object = Object.assign(Object.create({ inherited: true }), {
      own: 1,
      [symbol]: 2,
    }) as object;

    expect(hasOwn(object, "own")).toBe(true);
    expect(hasOwn(object, symbol)).toBe(true);
    expect(hasOwn(object, "inherited")).toBe(false);
  });

  it("narrows an object to contain the checked key", () => {
    const object: object = { value: 42 };
    if (hasOwn(object, "value")) {
      expectTypeOf(object.value).toEqualTypeOf<unknown>();
    }
  });
});
