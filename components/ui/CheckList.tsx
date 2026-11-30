import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";

/** Ruled list with a green tick on each line (features, pricing plans). */
export function CheckList({ items, className, size = "md" }: { items: readonly string[]; className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "grid grid-cols-[26px_1fr] gap-2 border-t border-line text-base leading-snug",
            size === "md" ? "py-3 md:text-[17px]" : "py-2.75",
          )}
        >
          <Icon name="check" size={18} weight={2.2} className="mt-0.5 text-agave" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
