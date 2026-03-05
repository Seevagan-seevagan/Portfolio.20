import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "min-h-screen py-20 px-4 md:px-8 lg:px-16 flex flex-col justify-center max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </section>
  );
}
