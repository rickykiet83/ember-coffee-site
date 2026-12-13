"use client";

import { Check } from "lucide-react";
import { useEnquiryCoffees } from "@/components/EnquiryCoffees";
import { cn } from "@/lib/utils";

// Adds a coffee to the enquiry form. Pressing it again takes it out.
export default function AddToEnquiryButton({ name }: { name: string }) {
  const { coffees, toggle } = useEnquiryCoffees();
  const added = coffees.includes(name);

  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() => toggle(name)}
      className={cn(
        "inline-flex h-11 w-full items-center justify-center gap-2 rounded-ui px-5 text-[0.95rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        added
          ? "border border-ink/30 text-ink hover:border-ink/60 hover:bg-ink/5"
          : "bg-primary text-bg hover:bg-primary/85"
      )}
    >
      {added && <Check aria-hidden="true" className="size-4" />}
      {added ? "Added to enquiry" : "Add to enquiry"}
      <span className="sr-only">: {name}</span>
    </button>
  );
}
