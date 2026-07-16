export default function GlassCard({ children, className = "", as: Tag = "div", hover = true }) {
  return (
    <Tag
      className={`glass-panel rounded-3xl p-6 md:p-8 ${
        hover ? "transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_0_40px_-15px_rgba(139,92,246,0.6)]" : ""
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
