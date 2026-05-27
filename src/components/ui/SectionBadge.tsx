interface SectionBadgeProps {
  text: string;
  variant?: "blue" | "cyan";
}

export default function SectionBadge({
  text,
  variant = "blue",
}: SectionBadgeProps) {
  const base =
    "inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4";
  const colors = {
    blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300",
    cyan: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300",
  };

  return <span className={`${base} ${colors[variant]}`}>{text}</span>;
}
