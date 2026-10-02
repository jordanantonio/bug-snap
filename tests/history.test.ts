import { it, expect } from "vitest";
import { scene } from "../src/canvas/annotationEngine";
import { change, history } from "../src/canvas/history";
const original = history(scene(100, 100));
const box = { x: 3, y: 3, width: 30, height: 40 };
const marked = change(original, { tool: "blur", box, color: "red", size: 2 });
const cropped = change(marked, { tool: "crop", box });
it("keeps vectors in image space", () => {
  expect(original.current.marks).toEqual([]);
  expect(cropped.current.view).toEqual(box);
  expect(cropped.current.marks).toBe(marked.current.marks);
});
it("restores crop and masks", () => {
  const back = change(cropped, "undo");
  expect(back.current).toEqual(marked.current);
  expect(change(back, "undo").current).toEqual(original.current);
  expect(change(back, "redo")).toEqual(cropped);
});
it("drops stale future after a branch", () =>
  expect(change(change(marked, "undo"), { tool: "crop", box }).future).toEqual(
    [],
  ));
it("ignores empty crops", () =>
  expect(change(original, { tool: "crop", box: { ...box, width: 0 } })).toBe(
    original,
  ));
it("leaves empty stacks intact", () =>
  expect(change(change(original, "redo"), "undo")).toBe(original));
