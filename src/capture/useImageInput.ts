import { useEffect } from "react";
export function useImageInput(select: (file: File) => void) {
  useEffect(() => {
    function paste(e: ClipboardEvent) {
      const image = Array.from(e.clipboardData?.files ?? []).find((f) =>
        f.type.startsWith("image/"),
      );
      if (image) {
        e.preventDefault();
        select(image);
      }
    }
    function over(e: DragEvent) {
      if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
    }
    function drop(e: DragEvent) {
      const file = e.dataTransfer?.files[0];
      if (file) {
        e.preventDefault();
        select(file);
      }
    }
    window.addEventListener("paste", paste);
    window.addEventListener("dragover", over);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("paste", paste);
      window.removeEventListener("dragover", over);
      window.removeEventListener("drop", drop);
    };
  }, [select]);
}
