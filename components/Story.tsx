import Image from "next/image";

export default function Story() {
  return (
    <section
      id="story"
      data-reveal
      className="mx-auto grid max-w-[1120px] scroll-mt-6 gap-10 px-6 section-y min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-16"
    >
      <Image
        src="/images/story-roastery.webp"
        alt="A roaster scoops beans from a drum roaster in a brick roastery, beside sacks stamped Đắk Lắk and Lâm Đồng, Vietnam"
        width={1344}
        height={756}
        sizes="(min-width: 900px) 530px, 100vw"
        className="w-full rounded-ui"
      />

      <div>
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
          From the Central Highlands to the South Coast
        </h2>
        <div className="mt-6 max-w-[38rem] space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            Vietnam grows more coffee than almost anywhere, yet most of it
            leaves the country as cheap commodity beans. We work with four
            family-run estates in Đắk Lắk and Lâm Đồng that pick ripe cherry by
            hand and dry it slowly, and we pay them well above the market price
            to keep doing it that way.
          </p>
          <p>
            The beans come to our small roaster in Wollongong, where we roast
            in 12 kg batches and taste every one. We keep the roast just light
            enough that you can still tell one estate from another, then bag it
            and post it while it&rsquo;s at its best.
          </p>
        </div>
      </div>
    </section>
  );
}
