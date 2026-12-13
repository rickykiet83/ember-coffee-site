import ButtonLink from "@/components/ButtonLink";

// The closing call to action. Repeats the hero's main button.
export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      data-reveal
      className="mx-auto max-w-[1120px] px-6 section-y"
    >
      <div className="border-t border-ink/15 pt-12 min-[900px]:flex min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-16 min-[900px]:pt-16">
        <div className="max-w-[36rem]">
          <h2
            id="final-cta-heading"
            className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em] text-balance"
          >
            Next Tuesday&rsquo;s roast could be yours.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Pick a coffee and we&rsquo;ll roast it, bag it and post it within
            48 hours.
          </p>
        </div>

        <ButtonLink
          href="#coffee"
          className="mt-8 w-full shrink-0 min-[600px]:w-auto min-[900px]:mt-0"
        >
          Shop coffee
        </ButtonLink>
      </div>
    </section>
  );
}
