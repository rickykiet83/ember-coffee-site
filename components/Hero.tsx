import { ArrowRight } from "lucide-react";
import ButtonLink from "@/components/ButtonLink";
import HeroVideo from "@/components/HeroVideo";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh items-end overflow-hidden section-y"
    >
      <HeroVideo className="absolute inset-0 -z-20 h-full w-full object-cover" />
      {/* A light overlay keeps the video bright. The text gets its own darker
          panel below, so it stays readable over the bright parts. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-bg/35" />

      {/* From 900px the text sits in the left column of two, so it never
          crosses the middle of the hero and the cup stays clear. */}
      <div className="mx-auto w-full max-w-[1120px] px-6 min-[900px]:grid min-[900px]:grid-cols-2">
        {/* Negative margins keep the text lined up with the logo. */}
        <div className="-mx-6 bg-bg/70 px-6 py-8 backdrop-blur-sm min-[900px]:mx-0 min-[900px]:-ml-6 min-[900px]:rounded-ui min-[900px]:p-6">
          <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
            Coffee roasted this week, not last season.
          </h1>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink/85">
            Small-batch beans from family-run estates in Vietnam&rsquo;s Central
            Highlands, roasted in Wollongong and posted to your door.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href="#coffee">Shop coffee</ButtonLink>
            <a
              href="#story"
              className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Our story
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
