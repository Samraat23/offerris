import Badge from "@/components/ui/Badge";
import FadeInUp from "@/components/motion/FadeInUp";

export default function SectionHeading({
  eyebrow,
  title,
  subcopy,
  align = "left",
  className = "",
}) {
  const alignClasses = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignClasses} ${className}`}>
      {eyebrow && (
        <FadeInUp>
          <Badge>{eyebrow}</Badge>
        </FadeInUp>
      )}
      <FadeInUp delay={0.08}>
        <h2 className="font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-semibold leading-[1.08] tracking-tight text-ink">
          {title}
        </h2>
      </FadeInUp>
      {subcopy && (
        <FadeInUp delay={0.16}>
          <p className="text-base leading-relaxed text-ink-muted md:text-lg">{subcopy}</p>
        </FadeInUp>
      )}
    </div>
  );
}
