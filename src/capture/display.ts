import { decodeImage } from "./image";
export async function captureDisplay() {
  if (!navigator.mediaDevices?.getDisplayMedia)
    throw Error("Screen capture unavailable. Paste a screenshot instead.");
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: true,
    audio: false,
  });
  const video = document.createElement("video");
  try {
    video.muted = true;
    video.srcObject = stream;
    await video.play();
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")!.drawImage(video, 0, 0);
    return decodeImage(canvas.toDataURL());
  } finally {
    stream.getTracks().forEach((track) => track.stop());
    video.srcObject = null;
  }
}
