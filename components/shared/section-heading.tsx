import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
  align?: "left" | "center";
  tone?: "default" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "default"
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.34em]",
          tone === "light" ? "text-[#ffd596]" : "text-sun"
        )}
      >
        {eyebrow}
      </p>
      <h2 className={cn("section-title", tone === "light" && "text-white")}>{title}</h2>
      <p
        className={cn(
          "section-copy",
          align === "center" && "mx-auto",
          tone === "light" && "text-white/72"
        )}
      >
        {copy}
      </p>
    </div>
  );
}
