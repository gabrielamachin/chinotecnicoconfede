import type { Term } from "../data/vocab";

export default function VocabCard({ term, large = false }: { term: Term; large?: boolean }) {
  return (
    <article className="card">
      <span
        lang="zh-Hans"
        className={`block font-han font-bold leading-tight ${large ? "text-[clamp(5rem,16vw,8rem)]" : "text-5xl"}`}
      >
        {term.hanzi}
      </span>
      <p className={`mt-1 text-gold ${large ? "text-2xl" : ""}`}>{term.pinyin}</p>
      <p className="mt-1">{term.es}</p>
      {term.use && <p className="mt-2 text-sm text-mist">{term.use}</p>}
    </article>
  );
}
