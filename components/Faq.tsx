import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    question: "Should I buy whole bean or ground?",
    answer:
      "Whole bean stays fresh longest, so choose it if you have a grinder. If you don't, we'll grind to order for your brewer: phin, espresso, pour-over or plunger. Just tell us which in your enquiry.",
  },
  {
    question: "How fresh is the coffee when it arrives?",
    answer:
      "We roast every Tuesday and post within 48 hours, so most bags reach you within a week of roasting. Every bag has its roast date printed on the back. It's at its best from about 5 to 30 days after roasting.",
  },
  {
    question: "How long does shipping take, and what does it cost?",
    answer:
      "We post with Australia Post. Orders usually arrive in 2 to 5 business days. Shipping is $9 a bag and free on orders over $60.",
  },
  {
    question: "Do you supply cafes or offices?",
    answer: (
      <>
        Yes. We supply cafes and offices around the Illawarra and Sydney with
        wholesale pricing, regular deliveries and help dialling in your
        equipment. <a href="#enquire">Send us an enquiry</a> and we&rsquo;ll be
        in touch within one business day.
      </>
    ),
  },
  {
    question: "Do you do gifts or subscriptions?",
    answer: (
      <>
        We put together gift boxes with a phin filter and two coffees, and we
        can set up a regular delivery of your favourite. For either,{" "}
        <a href="#enquire">send us an enquiry</a> and tell us what you have in
        mind.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      data-reveal
      className="mx-auto grid max-w-[1120px] scroll-mt-6 gap-10 px-6 section-y min-[900px]:grid-cols-[1fr_2fr] min-[900px]:gap-16"
    >
      <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
        Questions, answered
      </h2>

      <Accordion type="single" collapsible className="border-t border-ink/15">
        {questions.map((item) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            className="border-b border-ink/15"
          >
            <AccordionTrigger className="py-5 text-[1.05rem] font-medium hover:no-underline hover:text-primary">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-ink/80 [&_a]:text-ink [&_a]:decoration-primary">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
