export async function decodeImage(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const { naturalWidth: w, naturalHeight: h } = image;
  if (!w || !h || w * h > 32000000 || Math.max(w, h) > 16384)
    throw Error("Choose a smaller image (32 megapixels maximum).");
  return image;
}
export async function loadFile(file: File) {
  if (
    ![
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
      "image/avif",
    ].includes(file.type)
  )
    throw Error("Choose a PNG, JPEG, GIF, WebP or AVIF image.");
  const url = URL.createObjectURL(file);
  try {
    return await decodeImage(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}
