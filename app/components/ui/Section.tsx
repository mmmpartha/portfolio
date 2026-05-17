import { cn } from "@/app/lib/utils";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
};

export function Section({ id, children, className, innerClassName }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-10 sm:py-14 lg:py-16", className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
