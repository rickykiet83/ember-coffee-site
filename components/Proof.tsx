// Each fact is split around its key figure, which is shown in Primary.
// A non-breaking space (\u00a0) keeps each number on the same line as its word.
const facts = [
  { before: "Roasted within", figure: "7\u00a0days", after: "of shipping" },
  { before: "Sourced from", figure: "4\u00a0Vietnamese estates", after: "" },
  { before: "", figure: "4.8\u00a0average", after: "from 1,200 reviews" },
];

export default function Proof() {
  return (
    <section
      aria-label="Why Ember"
      data-reveal
      className="mx-auto max-w-[1120px] px-6 section-y"
    >
      <ul className="grid border-y border-ink/15 min-[600px]:grid-cols-3">
        {facts.map((fact) => (
          <li
            key={fact.figure}
            className="border-ink/15 py-6 font-display text-[1.25rem] leading-snug font-medium tracking-[-0.01em] text-balance not-last:border-b min-[600px]:px-6 min-[600px]:py-8 min-[600px]:not-last:border-r min-[600px]:not-last:border-b-0 min-[600px]:first:pl-0 min-[900px]:text-[1.5rem]"
          >
            {fact.before && `${fact.before} `}
            <span className="text-primary">{fact.figure}</span>
            {fact.after && ` ${fact.after}`}
          </li>
        ))}
      </ul>
    </section>
  );
}
