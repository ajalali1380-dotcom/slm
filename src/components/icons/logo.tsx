import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={cn("w-auto h-8 text-primary", className)}
    viewBox="0 0 180 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="IraniMarket Logo"
  >
    <path
      d="M14.04 10.11H25.96L28 34H12L14.04 10.11Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M16 14C16 11.7909 17.7909 10 20 10C22.2091 10 24 11.7909 24 14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <text
      x="40"
      y="29"
      fontFamily="Belleza, serif"
      fontSize="28"
      fill="currentColor"
    >
      IraniMarket
    </text>
  </svg>
);
