import type { Scene, Mark } from "./annotationEngine";
import { arrow } from "./arrow";
import { rectangle } from "./rectangle";
import { badge } from "./badge";
import { label } from "./text";
import { mask } from "./privacy";
import { pen } from "./pen";
function draw(ctx: CanvasRenderingContext2D, m: Mark) {
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = m.color;
  ctx.lineWidth = m.size;
  ctx.lineCap = ctx.lineJoin = "round";
  switch (m.tool) {
    case "rect":
      rectangle(ctx, m.box);
      break;
    case "arrow":
      arrow(ctx, m.start, m.end);
      break;
    case "pen":
      pen(ctx, m.points);
      break;
    case "text":
      label(ctx, m.at, m.text);
      break;
    case "number":
      badge(ctx, m.at, m.number);
      break;
    case "blur":
    case "redact":
      mask(ctx, m.box, m.tool === "redact");
      break;
  }
  ctx.restore();
}
export function render(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  scene: Scene,
  scale = 1,
) {
  const { view, marks } = scene;
  canvas.width = view.width * scale;
  canvas.height = view.height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");
  ctx.scale(scale, scale);
  ctx.translate(-view.x, -view.y);
  ctx.drawImage(image, 0, 0);
  marks.forEach((mark) => draw(ctx, mark));
}
