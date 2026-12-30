import { site } from "../data/site";

export default function Socials() {
  return (
    <section className="wrap page-section" id="redes">
      <h2 className="max-w-[24ch] text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">
        Sigue practicando chino mandarín técnico
      </h2>
      <p className="mt-4 max-w-[60ch]">
        Encuentra más frases y situaciones reales en las redes de {site.handle}.
      </p>
      <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-3">
        {site.socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid gap-0.5 rounded-[20px] border-2 border-panel bg-panel px-6 py-5 no-underline hover:border-gold"
            >
              <strong>{s.name}</strong>
              <span className="text-mist">{site.handle}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
