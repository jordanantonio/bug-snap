import type { Box } from "./geometry";
export function grid(box: Box) {
  return {
    width: Math.max(1, Math.floor(box.width / 18)),
    height: Math.max(1, Math.floor(box.height / 18)),
  };
}
export function mask(ctx: CanvasRenderingContext2D, box: Box, solid: boolean) {
  const { x, y, width, height } = box;
  if (solid) {
    ctx.fillStyle = "#111827";
    ctx.fillRect(x, y, width, height);
    return;
  }
  // Sample the composite so subsequent pixelation never restores previously hidden pixels.
  const tile = document.createElement("canvas");
  Object.assign(tile, grid(box));
  const sample = tile.getContext("2d")!;
  const { a, d, e, f } = ctx.getTransform();
  sample.drawImage(
    ctx.canvas,
    x * a + e,
    y * d + f,
    width * a,
    height * d,
    0,
    0,
    tile.width,
    tile.height,
  );
  ctx.clearRect(x, y, width, height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(tile, x, y, width, height);
}
