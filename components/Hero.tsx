import ButtonLink from "@/components/ButtonLink";
import HeroVideo from "@/components/HeroVideo";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh items-end overflow-hidden section-y"
    >
      <HeroVideo className="absolute inset-0 -z-20 h-full w-full object-cover" />
      {/* Flat dark overlay so the text stays readable over the video. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg/65" />

      <div className="mx-auto w-full max-w-[1120px] px-6">
        <div className="max-w-[40rem]">
          <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
            Coffee roasted this week, not last season.
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink/85">
            Small-batch beans from family farms in Vietnam&rsquo;s Central
            Highlands, roasted in Wollongong and posted to your door.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#coffee">Shop coffee</ButtonLink>
            <ButtonLink href="#story" variant="outline">
              Our story
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
