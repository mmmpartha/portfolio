import { cn } from "@/app/lib/utils";

type DevWindowProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
  badge?: string;
};

export function DevWindow({ title, children, className, badge }: DevWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-[#0c0c10] shadow-[0_0_0_1px_rgba(99,102,241,0.08),0_12px_40px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-[#141419] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-1 truncate font-mono text-[10px] text-zinc-500 sm:text-[11px]">
          {title}
        </span>
        {badge && (
          <span className="ml-auto rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-medium text-emerald-400">
            {badge}
          </span>
        )}
      </div>
      <div className="p-3 font-mono text-[11px] leading-relaxed sm:p-4 sm:text-xs">
        {children}
      </div>
    </div>
  );
}
