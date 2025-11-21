import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
    <svg
      className={cn("w-auto h-8 text-primary", className)}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="IraniMarket Logo"
    >
        <path d="M20 5L28.6603 10V20L20 25L11.3397 20V10L20 5Z" fill="currentColor" fillOpacity="0.2"/>
        <path d="M20 15L24.3301 17.5V22.5L20 25L15.6699 22.5V17.5L20 15Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11.3397 10L20 15L28.6603 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.3397 20V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M28.6603 20V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15.6699 22.5L11.3397 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24.3301 22.5L28.6603 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 25V35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 35H30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
