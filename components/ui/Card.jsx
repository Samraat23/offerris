import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icons";

export default function Card({
  eyebrow,
  title,
  description,
  href,
  footer,
  className = "",
  children,
}) {
  const Wrapper = href ? Link : "div";
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group glass-panel relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.55)] ${className}`}
    >
      {eyebrow && (
        <span className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-violet-soft">
          {eyebrow}
        </span>
      )}
      {title && (
        <h3 className="mb-3 font-display text-xl font-semibold text-ink">{title}</h3>
      )}
      {description && <p className="text-sm leading-relaxed text-ink-muted">{description}</p>}
      {children}
      {(footer || href) && (
        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-cyan">
          {footer || "Learn more"}
          <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      )}
    </Wrapper>
  );
}
