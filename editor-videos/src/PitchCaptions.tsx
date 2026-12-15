import { Easing, interpolate } from "remotion";
import captions from "./captions.json";
import cuts from "./cuts.json";

type Word = (typeof captions)[number];
type Cue = {
  startMs: number;
  endMs: number;
  lines: Word[][];
};

const captionFps = 25;
const sentenceEnd = /[.!?;…]["»”)]*$/u;
const breakPunctuation = /[,;:.!?…]["»”)]*$/u;
const accentWords =
  /^(acolite|barrio[s]?|vecino[s]?|negocio[s]?|oportunidad(?:es)?|necesidad(?:es)?|colaboraci[oó]n|clientes|presupuesto|ventas?|visibilidad|recompensas?|sellos?|comunidad(?:es)?|inteligencia|artificial)$/iu;

const captionText = (words: Word[]) =>
  words.map((word) => word.text.trim()).join(" ");

const balanceLines = (words: Word[]): Word[][] => {
  if (captionText(words).length <= 36 || words.length < 3) return [words];

  // Break only at a word boundary and favor two lines of similar length.
  const options = words.slice(1).map((_, index) => {
    const left = words.slice(0, index + 1);
    const right = words.slice(index + 1);
    const leftLength = captionText(left).length;
    const rightLength = captionText(right).length;
    const punctuation = breakPunctuation.test(left[left.length - 1].text);
    return {
      lines: [left, right],
      cost:
        Math.abs(leftLength - rightLength) +
        Math.max(0, leftLength - 36, rightLength - 36) * 3 -
        (punctuation ? 4 : 0),
    };
  });
  return options.sort((first, second) => first.cost - second.cost)[0].lines;
};

const groupWords = (words: Word[]) => {
  const phrases: Word[][] = [];
  let phrase: Word[] = [];

  for (const word of words) {
    const previous = phrase[phrase.length - 1];
    if (previous) {
      const pause = word.startMs - previous.endMs;
      const nextLength = captionText([...phrase, word]).length;
      const duration = word.endMs - phrase[0].startMs;
      const canBreak =
        phrase.length >= 3 && breakPunctuation.test(previous.text);
      if (
        pause >= 500 ||
        sentenceEnd.test(previous.text) ||
        nextLength > 65 ||
        duration > 3600 ||
        (canBreak && duration > 2350)
      ) {
        phrases.push(phrase);
        phrase = [];
      }
    }
    phrase.push(word);
  }
  if (phrase.length) phrases.push(phrase);
  return phrases;
};

const cuesByCut = new Map<number, Cue[]>(
  cuts.map(({ startFrame, endFrame }) => {
    const startMs = (startFrame * 1000) / captionFps;
    const endMs = (endFrame * 1000) / captionFps;
    const words = captions.filter(
      (word) => word.endMs > startMs && word.startMs < endMs,
    );
    const phrases = groupWords(words);
    return [
      startFrame,
      phrases.map((phrase, index) => {
        const first = phrase[0];
        const last = phrase[phrase.length - 1];
        const previous = phrases[index - 1];
        const nextLead = (phrases[index + 1]?.[0].startMs ?? endMs) - 75;
        return {
          startMs: Math.max(
            first.startMs - 75,
            previous?.[previous.length - 1].endMs ?? startMs,
            startMs,
          ),
          endMs: Math.min(
            endMs,
            Math.max(last.endMs, Math.min(nextLead, last.endMs + 160)),
          ),
          lines: balanceLines(phrase),
        };
      }),
    ];
  }),
);

const easing = Easing.bezier(0.2, 0.7, 0.2, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const PitchCaptions = ({
  cutStartFrame,
  sourceMs,
}: {
  cutStartFrame: number;
  sourceMs: number;
}) => {
  const cue = cuesByCut
    .get(cutStartFrame)
    ?.find(({ startMs, endMs }) => sourceMs >= startMs && sourceMs < endMs);
  if (!cue) return null;

  const fadeIn = interpolate(sourceMs - cue.startMs, [0, 115], [0, 1], {
    ...clamp,
    easing,
  });
  const fadeOut = interpolate(cue.endMs - sourceMs, [0, 110], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        bottom: 66,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity: Math.min(fadeIn, fadeOut),
        translate: `0 ${(1 - fadeIn) * 9}px`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          padding: "12px 28px 14px",
          borderRadius: 18,
          background: "rgba(32, 23, 50, 0.96)",
          boxShadow: "0 8px 28px rgba(32, 23, 50, 0.20)",
          border: "1px solid rgba(248,245,252,0.22)",
          color: "#fbfaf7",
          fontFamily: "Manrope, 'Source Sans 3', sans-serif",
          fontSize: 39,
          fontWeight: 650,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          textAlign: "center",
        }}
      >
        {cue.lines.map((line) => (
          <div key={line[0].startMs}>
            {line.map((word, index) => {
              const active = sourceMs >= word.startMs && sourceMs < word.endMs;
              const term = word.text
                .trim()
                .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
              const accent = accentWords.test(term);
              return (
                <span
                  key={`${word.startMs}-${index}`}
                  style={{
                    color: active ? "#ffda8c" : accent ? "#e8dcff" : "#fbfaf7",
                    fontWeight: accent ? 800 : 650,
                  }}
                >
                  {index > 0 ? " " : ""}
                  {word.text.trim()}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
