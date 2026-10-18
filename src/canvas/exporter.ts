import type { Scene } from "./annotationEngine";
import { render } from "./render";
export function png(image: HTMLImageElement, scene: Scene) {
  const canvas = document.createElement("canvas");
  const { width, height } = scene.view;
  const scale =
    width * height <= 8000000 && Math.max(width, height) <= 8192 ? 2 : 1;
  render(canvas, image, scene, scale);
  const data = canvas.toDataURL("image/png");
  if (data === "data:,") throw Error("Image too large. Crop it first.");
  return data;
}
export function download(url: string, name = "bug-snap.png") {
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
}

export async function copyPng(data: string) {
  const blob = fetch(data).then((response) => response.blob());
  await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
}
