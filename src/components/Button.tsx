import type { ReactNode } from "react";

const base = "inline-block rounded-full border-2 px-6 py-3.5 text-xl font-bold no-underline hover:brightness-110";
const variants = {
  primary: "border-vermilion bg-vermilion text-cream",
  ghost: "border-mist text-cream",
};

type Props = { href: string; variant?: keyof typeof variants; download?: boolean; children: ReactNode };

export default function Button({ href, variant = "primary", download, children }: Props) {
  return (
    <a className={`${base} ${variants[variant]}`} href={href} download={download}>
      {children}
    </a>
  );
}
