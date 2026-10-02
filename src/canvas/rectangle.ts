import type { Box } from "./geometry";
export function rectangle(ctx: CanvasRenderingContext2D, box: Box) {
  const { x, y, width, height } = box;
  ctx.save();
  ctx.globalAlpha = 0.09;
  ctx.fillRect(x, y, width, height);
  ctx.restore();
  ctx.strokeRect(x, y, width, height);
}
