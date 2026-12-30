import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="wrap space-y-2 border-t border-panel pb-16 pt-12 text-mist">
      <p>{site.name} · {site.handle}</p>
      <p className="text-sm">
        Prepárate para resolver situaciones en chino mandarín. <span lang="zh-Hans">我们一起加油！</span>
      </p>
      <p className="text-sm">© {new Date().getFullYear()} {site.name} · Todos los derechos reservados.</p>
    </footer>
  );
}
