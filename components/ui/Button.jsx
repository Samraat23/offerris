import Link from "next/link";
import { IconArrowRight } from "@/components/ui/Icons";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-violet to-cyan text-bg shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.7)]",
  secondary:
    "glass-panel text-ink hover:border-cyan/50 hover:text-cyan",
  magenta:
    "bg-magenta text-white hover:shadow-[0_0_30px_-5px_rgba(247,37,133,0.7)]",
  ghost: "text-ink-muted hover:text-ink",
};

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  icon = true,
  ...rest
}) {
  const classes = `group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${VARIANTS[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
}
