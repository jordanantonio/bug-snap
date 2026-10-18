import { useRef } from "react";
import { MonitorUp, Upload, Download, Copy } from "lucide-react";
import { samples, type Sample } from "../capture/samples";
export function Sources({
  select,
  capture,
  sample,
  download,
  copy,
}: {
  select: (file: File) => void;
  capture: () => void;
  sample: (value: Sample) => void;
  copy?: () => void;
  download?: () => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="sources flex flex-wrap gap-2 items-center">
      <input
        type="file"
        ref={ref}
        hidden
        accept="image/png,image/webp,image/jpeg,image/avif,image/gif"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) select(file);
          e.target.value = "";
        }}
      />
      <button onClick={() => ref.current?.click()}>
        <Upload />
        Upload
      </button>
      <button onClick={capture}>
        <MonitorUp />
        Capture
      </button>
      <select
        value=""
        aria-label="Load sample"
        onChange={(e) => sample(e.target.value as Sample)}
      >
        <option value="" disabled>
          Samples
        </option>
        {Object.entries(samples).map(([id, s]) => (
          <option value={id} key={id}>
            {s.name}
          </option>
        ))}
      </select>
      <button
        className="ml-auto"
        title="Copy PNG"
        disabled={!copy}
        onClick={copy}
      >
        <Copy />
      </button>
      <button disabled={!download} onClick={download} title="Download PNG">
        <Download />
        PNG
      </button>
    </div>
  );
}
