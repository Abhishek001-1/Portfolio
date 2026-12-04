import { motion, useReducedMotion } from "framer-motion";
import type { AnchorHTMLAttributes, ElementType, ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;
const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
type P = { children?: ReactNode; className?: string };

export const Micro = ({ children, className }: P) => <span className={cn("micro block", className)}>{children}</span>;

export const Chip = ({ children }: P) => (
  <span className="rounded-md border border-hairline bg-glass px-2 py-1 font-mono text-micro text-ink-muted">{children}</span>
);

/** Scroll entrance; renders instantly under reduced motion. */
export function Reveal({ children, className, delay = 0 }: P & { delay?: number }) {
  if (useReducedMotion()) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose lines slide up out of their own masks. */
export function MaskText({ lines, as: Tag = "h1", className }: { lines: string[]; as?: ElementType; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.85, delay: 0.1 + i * 0.07, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

const BTN = {
  solid: "bg-ink text-abyss hover:bg-white",
  line: "panel interactive text-ink-secondary hover:text-ink",
  quiet: "text-ink-muted hover:text-ink",
};

export const Button = ({ variant = "line", className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof BTN }) => (
  <a
    {...props}
    className={cn(
      "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-all duration-[var(--dur-fast)] ease-glide active:scale-[0.98]",
      BTN[variant],
      className,
    )}
  />
);

/** Page section with a "01 LABEL ────" chapter head and lustre title. */
export function Section({ id, index, label, title, description, children }: P & { id: string; index: number; label: string; title: string; description?: string }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 py-20 lg:px-10">
      <Reveal className="mb-10 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="data text-micro text-ink-ghost">{String(index).padStart(2, "0")}</span>
          <span className="micro">{label}</span>
          <span className="h-px flex-1 bg-hairline" aria-hidden />
        </div>
        <h2 className="display text-lustre text-xl lg:text-2xl">{title}</h2>
        {description && <p className="copy max-w-[60ch] text-base text-ink-muted">{description}</p>}
      </Reveal>
      {children}
    </section>
  );
}
