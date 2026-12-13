import ButtonLink from "@/components/ButtonLink";
import HeroVideo from "@/components/HeroVideo";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-[1120px] gap-10 px-6 section-y min-[900px]:grid-cols-[1fr_1.1fr] min-[900px]:items-center min-[900px]:gap-14"
    >
      <div>
        <p className="mb-5 text-sm font-medium tracking-[0.08em] text-primary uppercase">
          Small-batch Vietnamese coffee
        </p>
        <h1 className="font-display text-[clamp(2.4rem,6vw,3.9rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-balance">
          Vietnamese coffee, roasted slow in Wollongong.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink/80">
          We buy from growers in Vietnam&rsquo;s Central Highlands, roast a few
          batches each week and post them the same week, so your morning cup
          tastes like the farm, not the shelf.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#coffee">Shop the coffee</ButtonLink>
          <ButtonLink href="#enquire" variant="outline">
            Send an enquiry
          </ButtonLink>
        </div>
      </div>

      <HeroVideo />
    </section>
  );
}
