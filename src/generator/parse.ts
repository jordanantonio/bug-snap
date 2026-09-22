export function parse(note: string) {
  const steps: string[] = [],
    expected: string[] = [],
    actual: string[] = [],
    summary: string[] = [];
  let mode = summary;
  const lines = note
    .trim()
    .replace(/\r/g, "")
    .split(/\n+|(?<!\d\.)(?<=[.!?])\s+(?=[A-Z])/i)
    .flatMap((line) =>
      line.split(
        /(?:,\s*|\s+)(?=(?:then|next|finally|instead|but|expected:|actual:)\s)/i,
      ),
    );
  for (let line of lines) {
    line = line.trim();
    if (!line) continue;
    if (/^(?:steps(?: to reproduce)?|repro)\s*:/i.test(line)) {
      mode = steps;
      line = line.replace(/^[^:]+:\s*/, "");
    }
    if (
      /^(?:expected(?: result| behavior)?[:\s]|i expect(?:ed)?\b)/i.test(line)
    ) {
      mode = expected;
      line = line.replace(
        /^(?:expected(?: result| behavior)?|i expect(?:ed)?)[:\s]*/i,
        "",
      );
    } else if (
      /^(?:actual(?: result| behavior)?[:\s]|instead\b|but\b)/i.test(line)
    ) {
      mode = actual;
      line = line.replace(
        /^(?:actual(?: result| behavior)?|instead|but)[:,\s]*/i,
        "",
      );
    } else if (
      /^(?:\d+[.)]\s+|[-*]\s+|(?:first|then|next|finally)\b|(?:open|click|tap|go to|select|enter|press|scroll|drag|visit|navigate|sign in|refresh)\b)/i.test(
        line,
      )
    ) {
      mode = steps;
      line = line.replace(
        /^(?:\d+[.)]|[-*]|first|then|next|finally)[,\s]+/i,
        "",
      );
    } else if (/\bshould\b/i.test(line)) mode = expected;
    else if (
      mode === steps &&
      /\b(?:fails?|crashes|is|are|disappears|shows|doesn't|won't|overlaps|freezes)\b/i.test(
        line,
      )
    )
      mode = actual;
    if (line) mode.push(line);
  }
  return {
    steps,
    expected: expected.join(" "),
    actual: actual.join(" "),
    summary: summary.join(" "),
  };
}
