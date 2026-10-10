import { useRef } from "react";
import { MonitorUp, Upload, Download } from "lucide-react";
import { samples, type Sample } from "../capture/samples";
export function Sources({
  select,
  capture,
  sample,
  download,
}: {
  select: (file: File) => void;
  capture: () => void;
  sample: (value: Sample) => void;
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
        disabled={!download}
        onClick={download}
        title="Download PNG"
        className="ml-auto"
      >
        <Download />
        PNG
      </button>
    </div>
  );
}
