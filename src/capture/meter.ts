export async function meter(update: (level: number) => void) {
  const audio = new AudioContext();
  let stream: MediaStream | undefined;
  let frame = 0;
  function dispose() {
    cancelAnimationFrame(frame);
    stream?.getTracks().forEach((track) => track.stop());
    void audio.close();
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const analyzer = audio.createAnalyser();
    analyzer.fftSize = 512;
    audio.createMediaStreamSource(stream).connect(analyzer);
    const samples = new Float32Array(analyzer.fftSize);
    function tick() {
      analyzer.getFloatTimeDomainData(samples);
      update(
        Math.min(
          1,
          Math.sqrt(
            samples.reduce((sum, x) => sum + x * x, 0) / samples.length,
          ) * 7,
        ),
      );
      frame = requestAnimationFrame(tick);
    }
    tick();
    return dispose;
  } catch (error) {
    dispose();
    throw error;
  }
}
