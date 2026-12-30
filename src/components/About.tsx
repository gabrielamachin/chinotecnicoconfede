import { topics } from "../data/vocab";

export default function About() {
  return (
    <section className="wrap page-section" id="proyecto">
      <h2 className="max-w-[24ch] text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
        Chino mandarín para estudiar y trabajar
      </h2>
      <p className="mt-4 max-w-[60ch]">
        Si trabajas o estudias en producción, mantenimiento, logística o calidad, practica vocabulario útil para tus tareas y conversaciones profesionales.
      </p>
      <p className="mt-4 max-w-[60ch]">
        Cada término incluye hanzi, pinyin y traducción para que puedas consultarlo y practicarlo en contexto.
      </p>
      <dl className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((t) => (
          <div key={t.name}>
            <dt className="font-semibold">{t.name}</dt>
            <dd className="text-mist">{t.pinyin}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
