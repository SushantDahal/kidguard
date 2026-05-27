import { ReactNode } from "react";

interface SectionHeadingProps {
  badge: string;
  badgeVariant?: "blue" | "cyan";
  title: ReactNode;
  description: string;
}

export default function SectionHeading({
  badge,
  badgeVariant = "blue",
  title,
  description,
}: SectionHeadingProps) {
  const badgeClasses = {
    blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300",
    cyan: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300",
  };

  return (
    <div className="text-center mb-16">
      <span
        className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-full mb-4 ${badgeClasses[badgeVariant]}`}
      >
        {badge}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
        {description}
      </p>
    </div>
  );
}
