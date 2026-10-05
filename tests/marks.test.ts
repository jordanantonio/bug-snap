import { expect, it } from "vitest";
import { grid } from "../src/canvas/privacy";
import { nextNumber } from "../src/canvas/badge";
import { scene, apply } from "../src/canvas/annotationEngine";
it("samples a single pixel for small selections", () =>
  expect(grid({ x: 0, y: 0, width: 3, height: 4 })).toEqual({
    width: 1,
    height: 1,
  }));
it("reduces both dimensions", () =>
  expect(grid({ x: 10, y: 20, width: 180, height: 55 })).toEqual({
    width: 10,
    height: 3,
  }));
it("assigns badges by visible history", () => {
  const s = scene(100, 100);
  expect(nextNumber(s)).toBe(1);
  expect(
    nextNumber(
      apply(s, {
        tool: "number",
        number: 1,
        at: { x: 3, y: 4 },
        size: 2,
        color: "red",
      }),
    ),
  ).toBe(2);
});
