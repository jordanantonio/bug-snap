import { apply, type Scene, type Edit } from "./annotationEngine";
export interface History {
  past: Scene[];
  current: Scene;
  future: Scene[];
}
export const history = (current: Scene): History => ({
  past: [],
  current,
  future: [],
});
export function change(
  state: History,
  action: Edit | "undo" | "redo",
): History {
  const { past, current, future } = state;
  if (action === "undo")
    return past.length
      ? {
          past: past.slice(0, -1),
          current: past.at(-1)!,
          future: [current, ...future],
        }
      : state;
  if (action === "redo")
    return future.length
      ? {
          past: [...past, current],
          current: future[0],
          future: future.slice(1),
        }
      : state;
  const next = apply(current, action);
  return next === current
    ? state
    : { past: [...past, current], current: next, future: [] };
}
