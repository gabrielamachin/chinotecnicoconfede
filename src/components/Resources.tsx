import { resources } from "../data/resources";
import Button from "./Button";

export default function Resources() {
  if (resources.length === 0) return null;
  return (
    <section className="wrap page-section" id="recursos">
      <h2 className="max-w-[24ch] text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight">Recursos gratis</h2>
      <p className="mt-4 max-w-[60ch]">
        Descarga el material gratuito, repásalo a tu ritmo y tenlo a mano cuando lo necesites. <span lang="zh-Hans">我们一起加油！</span>
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {resources.map((r) => (
          <article className="card" key={r.file}>
            <h3 className="text-xl font-bold">{r.title}</h3>
            <p className="mt-2 text-mist">{r.description}</p>
            <div className="mt-6">
              <Button href={r.file} download>Descargar PDF</Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
