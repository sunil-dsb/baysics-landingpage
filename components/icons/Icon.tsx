import type { SVGProps } from "react";

const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "m5 12 5 5 9-10",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  kitchen: "M6 13h12v7H6zM6 13a4 4 0 1 1 3-6.6A4 4 0 1 1 18 13",
  server: "M3 17h18M5 17a7 7 0 0 1 14 0M12 8V6M10 6h4",
  bar: "M6 4h12l-6 8zM12 12v7M8 20h8",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  book: "M5 4h14v17H5zM9 4V3h6v1M9 10h6M9 14h6M9 18h4",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  userCheck: "M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M17 11l2 2 4-4",
  noCopy: "M8 4h10v12H8zM5 8v12h10M3 3l18 18",
  clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3 2",
  logout: "M15 12H3M7 8l-4 4 4 4M15 4h5v16h-5",
  download: "M12 3v12M7 10l5 5 5-5M4 20h16",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9M12 3c-2.5 2.5-3.8 5.5-3.8 9s1.3 6.5 3.8 9",
  users: "M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 5a3 3 0 0 1 0 6M18 14.5c1.9.6 3.1 2.6 3.5 5.5",
  chat: "M4 5h16v11H9l-5 4z",
} as const;

export type IconName = keyof typeof paths;

type Props = Omit<SVGProps<SVGSVGElement>, "stroke"> & { name: IconName; size?: number; weight?: number };

/** Decorative line icon. Always hidden from assistive tech: pair it with visible text. */
export function Icon({ name, size = 20, weight = 2, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}
