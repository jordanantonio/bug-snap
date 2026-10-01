export type Point = { x: number; y: number };
export type Box = Point & { width: number; height: number };
export function clamp({ x, y }: Point, view: Box) {
  return {
    x: Math.max(view.x, Math.min(view.x + view.width, x)),
    y: Math.max(view.y, Math.min(view.y + view.height, y)),
  };
}
export function selection(start: Point, end: Point, view: Box): Box {
  const a = clamp(start, view),
    b = clamp(end, view);
  const x = Math.floor(Math.min(a.x, b.x)),
    y = Math.floor(Math.min(a.y, b.y));
  return {
    x,
    y,
    width: Math.ceil(Math.max(a.x, b.x)) - x,
    height: Math.ceil(Math.max(a.y, b.y)) - y,
  };
}
export function project(p: Point, screen: Box, view: Box) {
  return clamp(
    {
      x: view.x + ((p.x - screen.x) * view.width) / screen.width,
      y: view.y + ((p.y - screen.y) * view.height) / screen.height,
    },
    view,
  );
}
