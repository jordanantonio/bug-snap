import { it, expect } from "vitest";
import { selection, project } from "../src/canvas/geometry";
const view = { x: 30, y: 40, width: 200, height: 100 };
it("clips selection to prior crop", () =>
  expect(selection({ x: 240, y: 180 }, { x: 0, y: 0 }, view)).toEqual(view));
it("rounds outward for privacy masks", () =>
  expect(selection({ x: 50.1, y: 70.8 }, { x: 40.5, y: 50 }, view)).toEqual({
    x: 40,
    y: 50,
    width: 11,
    height: 21,
  }));
it("projects CSS coordinates into source pixels", () =>
  expect(
    project({ x: 60, y: 35 }, { x: 10, y: 10, width: 100, height: 50 }, view),
  ).toEqual({ x: 130, y: 90 }));
