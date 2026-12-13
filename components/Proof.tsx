// TODO: these figures are stand-ins. Confirm them with Ember.
const facts = [
  { value: "Weekly", label: "Small batches roasted every Tuesday" },
  { value: "48 hrs", label: "From our roaster to the post office" },
  { value: "$60", label: "Spend this for free shipping Australia-wide" },
];

export default function Proof() {
  return (
    <section
      aria-label="Why Ember"
      data-reveal
      className="mx-auto max-w-[1120px] px-6 section-y"
    >
      <dl className="grid gap-8 border-y border-ink/10 py-10 min-[900px]:grid-cols-3 min-[900px]:gap-10">
        {facts.map((fact) => (
          <div key={fact.value} className="flex flex-col gap-1">
            <dt className="order-2 text-muted">{fact.label}</dt>
            <dd className="order-1 font-display text-[2rem] font-semibold tracking-[-0.02em]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
