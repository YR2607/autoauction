import { cn } from "@/lib/utils";

export function ArabicStar({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={cn("islamic-star", className)} />;
}

export function ArabicLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      lang="ar"
      className={cn(
        "arabic-accent whitespace-nowrap text-[12px] leading-none text-[#9a6b25]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  title,
  arabic,
  className,
}: {
  title: string;
  arabic: string;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2", className)}>
      <ArabicStar className="islamic-star-sm text-[#b9872f]" />
      <h2 className="text-sm font-bold uppercase tracking-wider text-[#0b3b60]">
        {title}
      </h2>
      <ArabicLabel>{arabic}</ArabicLabel>
    </div>
  );
}

export function PageHeading({
  title,
  arabic,
  className,
  titleClassName,
}: {
  title: string;
  arabic?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1", className)}>
      <ArabicStar className="text-[#b9872f]" />
      <h1
        className={cn(
          "text-2xl font-black uppercase tracking-wider text-[#0b3b60]",
          titleClassName,
        )}
      >
        {title}
      </h1>
      {arabic && <ArabicLabel className="pt-1 text-[13px]">{arabic}</ArabicLabel>}
    </div>
  );
}
