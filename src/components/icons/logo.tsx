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
        d="M12 10H28L25.5 34H14.5L12 10Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M15 14C15 11.7909 16.7909 10 19 10C21.2091 10 23 11.7909 23 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="42"
        y="29"
        fontFamily="sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="currentColor"
        letterSpacing="0.5"
      >
        IraniMarket
      </text>
    </svg>
  );
  