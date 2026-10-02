import type { Point } from "./geometry";
export function arrow(ctx: CanvasRenderingContext2D, start: Point, end: Point) {
  const dx = end.x - start.x,
    dy = end.y - start.y;
  const length = Math.hypot(dx, dy);
  const head = Math.min(length * 0.6, ctx.lineWidth * 5 + 6);
  ctx.save();
  ctx.translate(start.x, start.y);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(length - head * 0.6, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(length, 0);
  ctx.lineTo(length - head, -head * 0.5);
  ctx.lineTo(length - head * 0.75, 0);
  ctx.lineTo(length - head, head * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
