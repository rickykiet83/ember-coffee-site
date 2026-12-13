// Stand-in quotes, written for the launch. Replace them with real customer
// reviews before the site goes live.
const quotes = [
  {
    quote:
      "Every Vietnamese coffee I'd bought before tasted burnt. Midnight Espresso over condensed milk and ice is now how every Saturday starts.",
    name: "Linh",
    place: "Marrickville",
    coffee: "Midnight Espresso",
  },
  {
    quote:
      "The roast date is on the bag and it's never more than a week old when it arrives. You can smell the difference the moment you open it.",
    name: "Sam",
    place: "Thirroul",
    coffee: "House Blend",
  },
  {
    quote:
      "I asked which grind to use for my pour-over and got a proper answer that afternoon. The Đà Lạt tastes of honey and red apple, with no bitterness at all.",
    name: "Priya",
    place: "Newtown",
    coffee: "Đà Lạt Arabica",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      data-reveal
      className="mx-auto max-w-[1120px] scroll-mt-6 px-6 section-y"
    >
      <h2 className="max-w-[40rem] font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
        What home brewers say
      </h2>

      <ul className="mt-12 grid gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {quotes.map((item) => (
          <li key={item.name}>
            <figure className="flex h-full flex-col border-t border-ink/15 pt-6">
              <span
                aria-hidden="true"
                className="font-display text-[2.5rem] leading-none font-semibold text-primary"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 text-lg leading-relaxed text-ink/90">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold text-ink">{item.name}</span>
                <span className="text-muted">, {item.place}</span>
                <span className="mt-1 block text-muted">
                  Drinks {item.coffee}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
