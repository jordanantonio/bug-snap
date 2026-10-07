import { meter } from "./meter";
interface Recognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
  start(): void;
  stop(): void;
  abort(): void;
}
type Factory = new () => Recognition;
const browser = window as Window & {
  SpeechRecognition?: Factory;
  webkitSpeechRecognition?: Factory;
};
const Engine = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
export const canDictate = !!Engine;
export function dictate(
  transcript: (text: string) => void,
  level: (n: number) => void,
  end: (error?: string) => void,
) {
  if (!Engine) throw Error("Dictation unavailable");
  const engine = new Engine();
  engine.lang = navigator.language;
  engine.continuous = true;
  engine.interimResults = true;
  let dispose: (() => void) | undefined,
    closed = false;
  function close(error?: string) {
    if (closed) return;
    closed = true;
    dispose?.();
    end(error);
  }
  engine.onresult = (e) => {
    if (!closed)
      transcript(
        Array.from(e.results, (result) => result[0].transcript.trim()).join(
          " ",
        ),
      );
  };
  engine.onend = () => close();
  engine.onerror = (e) => close("Speech recognition: " + e.error);
  engine.start();
  void meter(level)
    .then((stop) => {
      if (closed) stop();
      else dispose = stop;
    })
    .catch(() => {
      if (!closed) level(-1);
    });
  return {
    stop: () => engine.stop(),
    cancel: () => {
      closed = true;
      dispose?.();
      engine.abort();
    },
  };
}
