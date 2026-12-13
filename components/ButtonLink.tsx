import { cn } from "@/lib/utils";

type ButtonLinkProps = React.ComponentProps<"a"> & {
  variant?: "primary" | "outline";
};

// A link styled as a button. Primary is the one orange call to action.
export default function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-ui px-5 text-[0.95rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        variant === "primary" && "bg-primary text-bg hover:bg-primary/85",
        variant === "outline" &&
          "border border-ink/30 text-ink hover:border-ink/60 hover:bg-ink/5",
        className
      )}
      {...props}
    />
  );
}
