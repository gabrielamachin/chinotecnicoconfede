import { heroTerm } from "../data/vocab";
import { resources } from "../data/resources";
import Button from "./Button";
import VocabCard from "./VocabCard";

export default function Hero() {
  return (
    <section className="wrap page-section grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-gold">
          Chino mandarín para contextos técnicos y profesionales
        </p>
        <h1 className="max-w-[14ch] text-[clamp(2.25rem,6vw,4rem)] font-bold leading-[1.1]">
          ¿Te falta un dato para avanzar? Confírmalo en chino mandarín.
        </h1>
        <p className="mt-4 max-w-[60ch]">
          Aprende vocabulario de producción, mantenimiento, logística, calidad y comercio exterior, con pinyin y traducciones para comunicarte en situaciones reales.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="#muestra">Practicar frases clave</Button>
          {resources.length > 0 && <Button href="#recursos" variant="ghost">Descargar glosario</Button>}
        </div>
        <p className="mt-3 text-sm text-mist">Empieza con tres expresiones clave para consultar y practicar.</p>
      </div>
      <VocabCard term={heroTerm} large />
    </section>
  );
}
