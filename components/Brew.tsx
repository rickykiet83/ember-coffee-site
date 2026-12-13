const steps = [
  {
    title: "Fill the phin",
    text: "Add two tablespoons of ground coffee, about 20 g, to the phin. Shake it level and press the filter down gently on top.",
  },
  {
    title: "Let it bloom",
    text: "Pour in a splash of just-off-the-boil water and wait 30 seconds while the grounds swell and release their gas.",
  },
  {
    title: "Fill and wait",
    text: "Top it up to the brim, put the lid on and let it drip for four to five minutes. Drink it black, or pour it over condensed milk and ice.",
  },
];

export default function Brew() {
  return (
    <section
      id="brew"
      data-reveal
      className="mx-auto max-w-[1120px] scroll-mt-6 px-6 section-y"
    >
      <div className="max-w-[40rem]">
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
          Brew it at home
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          The phin is the little metal filter behind every Vietnamese cafe
          coffee. It&rsquo;s cheap, slow and very hard to get wrong.
        </p>
      </div>

      <ol className="mt-12 grid gap-10 min-[900px]:grid-cols-3 min-[900px]:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t border-ink/15 pt-6">
            <span className="font-display text-[2rem] font-semibold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-[1.25rem] font-semibold">
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-ink/80">{step.text}</p>
          </li>
        ))}
      </ol>

      <p className="mt-12 text-ink/80">
        No phin? Every coffee also works in a pour-over, plunger or espresso
        machine.{" "}
        <a
          href="#coffee"
          className="font-medium text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors duration-200 hover:text-primary"
        >
          Shop the coffee
        </a>
      </p>
    </section>
  );
}
