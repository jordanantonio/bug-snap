import { useEffect } from "react";
import { tools } from "./Toolbar";
import type { Tool } from "../canvas/annotationEngine";
export function useShortcuts(
  select: (value: Tool) => void,
  undo: () => void,
  redo: () => void,
) {
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest("textarea,input,select,dialog"))) ||
        e.altKey
      )
        return;
      const letter = e.key.toUpperCase();
      if (e.metaKey || e.ctrlKey) {
        if (letter === "Z" || letter === "Y") {
          e.preventDefault();
          if (e.shiftKey || letter === "Y") redo();
          else undo();
        }
        return;
      }
      const match = tools.find((t) => t[2] === letter);
      if (match) select(match[0]);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [select, undo, redo]);
}
