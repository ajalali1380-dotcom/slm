import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={cn("w-auto h-8 text-primary", className)}
    viewBox="0 0 180 40"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="IraniMarket Logo"
  >
    <text
      x="40"
      y="28"
      fontFamily="Belleza, serif"
      fontSize="28"
      fill="currentColor"
    >
      IraniMarket
    </text>
    <path d="M20 10 C25.523 10 30 14.477 30 20 C30 25.523 25.523 30 20 30 C14.477 30 10 25.523 10 20 C10 14.477 14.477 10 20 10 Z M20 12 C15.582 12 12 15.582 12 20 C12 24.418 15.582 28 20 28 C24.418 28 28 24.418 28 20 C28 15.582 24.418 12 20 12 Z" />
    <path d="M5 35 V 5 H 9 V 35 Z" />
  </svg>
);
