import { cn } from "@/app/lib/utils";

type SectionHeaderProps = {
  label: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-8 sm:mb-10",
        align === "center" && "mx-auto max-w-2xl text-center",
        align === "left" && "max-w-2xl",
        className
      )}
    >
      <span className="mb-3 inline-block rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
        {label}
      </span>
      <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm leading-snug text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
