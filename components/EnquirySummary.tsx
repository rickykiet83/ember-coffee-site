"use client";

import { ArrowRight } from "lucide-react";
import { useEnquiryCoffees } from "@/components/EnquiryCoffees";

// A short line under the coffee cards that confirms what has been added and
// leads to the enquiry form.
export default function EnquirySummary() {
  const { coffees } = useEnquiryCoffees();

  return (
    <p aria-live="polite" className="mt-10 min-h-7 text-ink/80">
      {coffees.length > 0 && (
        <>
          {coffees.length === 1
            ? `${coffees[0]} is in your enquiry.`
            : `${coffees.length} coffees are in your enquiry.`}{" "}
          <a
            href="#enquire"
            className="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors duration-200 hover:text-primary"
          >
            Finish your enquiry
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </a>
        </>
      )}
    </p>
  );
}
