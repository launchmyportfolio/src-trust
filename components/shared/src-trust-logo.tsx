import { cn } from "@/lib/utils";
import Image from "next/image";

type SrcTrustLogoProps = {
  className?: string;
  titleClassName?: string;
  taglineClassName?: string;
  tagline: string;
};

export function SrcTrustLogo({
  className,
  titleClassName,
  taglineClassName,
  tagline
}: SrcTrustLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/src-trust-logo.svg"
        alt="SRC-Trust logo"
        width={56}
        height={56}
        className="h-11 w-11 rounded-2xl shadow-soft"
      />
      <div>
        <p className={cn("text-xl font-semibold tracking-tight", titleClassName)}>SRC-Trust</p>
        <p
          className={cn(
            "text-[11px] uppercase tracking-[0.28em] text-slate-500",
            taglineClassName
          )}
        >
          {tagline}
        </p>
      </div>
    </div>
  );
}
