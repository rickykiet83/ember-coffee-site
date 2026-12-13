import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";

// TODO: prices and bag sizes are stand-ins, and each `href` should point at
// the product's page in Ember's online store.
const coffees = [
  {
    name: "House Blend",
    roast: "Medium roast",
    notes: ["Dark chocolate", "Toasted almond", "Brown sugar"],
    brew: "Phin, plunger or drip",
    description:
      "Our everyday coffee. Robusta from Đắk Lắk for body, Arabica from Lâm Đồng for sweetness. Easy to love, black or white.",
    price: "$22",
    size: "250 g",
    image: "/images/product-house-blend.webp",
    alt: "A bag of House Blend tipped on its side, beans and almonds spilling onto stone",
    href: "#",
  },
  {
    name: "Midnight Espresso",
    roast: "Dark roast",
    notes: ["Cacao", "Molasses", "Smoky caramel"],
    brew: "Espresso or phin",
    description:
      "A Robusta-led blend roasted the Vietnamese way. Thick crema, big body, and made for cà phê sữa đá with condensed milk.",
    price: "$24",
    size: "250 g",
    image: "/images/product-midnight-espresso.webp",
    alt: "A bag of Midnight Espresso standing beside a cup of espresso with thick crema",
    href: "#",
  },
  {
    name: "Đà Lạt Arabica",
    roast: "Light roast",
    notes: ["Red apple", "Honey", "Jasmine"],
    brew: "Pour-over or AeroPress",
    description:
      "A single origin from one family-run estate near Đà Lạt, grown at 1,500 metres. Bright and clean, and a surprise if you only know Vietnamese coffee as strong.",
    price: "$28",
    size: "250 g",
    image: "/images/product-yirgacheffe.webp",
    alt: "A bag of Đà Lạt Arabica with an orange tab, standing on stone in soft light",
    href: "#",
  },
];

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
          Three coffees, each roasted to suit how you brew. Whole bean or
          ground to order, in resealable 250 g bags.
        </p>
      </div>

      <ul className="mt-12 grid gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {coffees.map((coffee) => (
          <li key={coffee.name} className="flex flex-col">
            <Image
              src={coffee.image}
              alt={coffee.alt}
              width={1000}
              height={563}
              sizes="(min-width: 900px) 350px, 100vw"
              className="aspect-[4/3] w-full rounded-ui object-cover"
            />

            <div className="mt-5 flex items-baseline justify-between gap-4">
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

            <p className="mt-1 text-sm text-muted">
              {coffee.roast} · {coffee.brew}
            </p>

            <p className="mt-4 leading-relaxed text-ink/80">
              {coffee.description}
            </p>

            <ul aria-label="Tasting notes" className="mt-4 mb-6 flex flex-wrap gap-2">
              {coffee.notes.map((note) => (
                <li
                  key={note}
                  className="rounded-ui border border-ink/15 px-2.5 py-1 text-sm text-ink/85"
                >
                  {note}
                </li>
              ))}
            </ul>

            <ButtonLink href={coffee.href} className="mt-auto w-full">
              Shop {coffee.name}
            </ButtonLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
