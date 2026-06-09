import { cn } from "@/lib/utils";

export function SaheliAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = { sm: "h-8 w-8 text-base", md: "h-10 w-10 text-lg", lg: "h-16 w-16 text-3xl" }[size];
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-(--color-terracotta) to-(--color-terracotta-deep) text-(--color-paper) shadow-sm",
        dims
      )}
      aria-hidden
    >
      <span className="font-(family-name:--font-urdu) leading-none translate-y-[-0.16em] translate-x-[0.06em]">
        س
      </span>
    </div>
  );
}
