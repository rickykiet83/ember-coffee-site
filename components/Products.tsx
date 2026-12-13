import Image from "next/image";
import AddToEnquiryButton from "@/components/AddToEnquiryButton";
import EnquirySummary from "@/components/EnquirySummary";
import { coffees } from "@/lib/coffees";

export default function Products() {
  return (
    <section
      id="coffee"
      data-reveal
      className="mx-auto max-w-[1120px] scroll-mt-6 px-6 section-y"
    >
      <div className="max-w-[40rem]">
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
          The coffee
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          Three coffees, each roasted to suit how you brew. Add the ones you
          like to your enquiry and we&rsquo;ll get them to you.
        </p>
      </div>

      {/* One column on phones, image-beside-text cards on tablets, then three
          columns from 900px. */}
      <ul className="mt-12 grid gap-12 min-[600px]:gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {coffees.map((coffee) => (
          <li
            key={coffee.name}
            className="flex flex-col min-[600px]:grid min-[600px]:grid-cols-2 min-[600px]:items-center min-[600px]:gap-6 min-[900px]:flex min-[900px]:items-stretch min-[900px]:gap-0"
          >
            <Image
              src={coffee.image}
              alt={coffee.alt}
              width={1000}
              height={563}
              sizes="(min-width: 900px) 350px, (min-width: 600px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-ui object-cover"
            />

            <div className="flex flex-1 flex-col">
              <div className="mt-5 flex items-baseline justify-between gap-4 min-[600px]:mt-0 min-[900px]:mt-5">
                <h3 className="font-display text-[1.4rem] font-semibold tracking-[-0.01em]">
                  {coffee.name}
                </h3>
                <p className="shrink-0 font-display text-[1.25rem] font-medium">
                  {coffee.price}
                  <span className="ml-1 font-sans text-sm text-muted">
                    / {coffee.size}
                  </span>
                </p>
              </div>

              <p className="mt-2 mb-6 text-ink/80">{coffee.note}</p>

              <div className="mt-auto">
                <AddToEnquiryButton name={coffee.name} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      <EnquirySummary />
    </section>
  );
}
