import { sampleTerms } from "../data/vocab";
import VocabCard from "./VocabCard";

export default function Sample() {
  return (
    <section className="wrap page-section" id="muestra">
      <h2 className="max-w-[24ch] text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
        Expresiones útiles para tus estudios y tu trabajo
      </h2>
      <p className="mt-4 max-w-[60ch]">
        Practica estas expresiones de mantenimiento y calidad. Lee el hanzi, revisa el pinyin y prueba decirlas en voz alta.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {sampleTerms.map((t) => (
          <VocabCard key={t.hanzi} term={t} />
        ))}
      </div>
    </section>
  );
}
