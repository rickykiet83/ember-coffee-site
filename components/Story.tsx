import BeanIllustration from "@/components/BeanIllustration";

export default function Story() {
  return (
    <section
      id="story"
      data-reveal
      className="mx-auto grid max-w-[1120px] scroll-mt-6 gap-12 px-6 section-y min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:items-center min-[900px]:gap-16"
    >
      <div>
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
          From the Central Highlands to the South Coast
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            Vietnam grows more coffee than almost anywhere, yet most of it
            leaves the country as cheap commodity beans. We work with four
            family-run estates in Đắk Lắk and Lâm Đồng that pick ripe cherry by hand
            and dry it slowly, and we pay them well above the market price to
            keep doing it that way.
          </p>
          <p>
            The beans come to our small roaster in Wollongong, where we roast
            in 12 kg batches and taste every one. We keep the roast just light
            enough that you can still tell one estate from another, then bag it
            and post it while it&rsquo;s at its best.
          </p>
        </div>
      </div>

      <BeanIllustration className="mx-auto w-full max-w-[280px] min-[900px]:max-w-[340px]" />
    </section>
  );
}
