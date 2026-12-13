"use client";

import { X } from "lucide-react";
import { useActionState, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions";
import { useEnquiryCoffees } from "@/components/EnquiryCoffees";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { site } from "@/lib/site";

const initialState: EnquiryState = { status: "idle", message: "" };

const fieldClass =
  "w-full rounded-ui border border-ink/20 bg-transparent px-3.5 py-3 text-base text-ink transition-colors duration-200 placeholder:text-muted hover:border-ink/40 focus-visible:border-primary focus-visible:outline-none aria-invalid:border-primary";

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 text-sm text-primary">
      {text}
    </p>
  );
}

export default function Enquiry() {
  const { coffees, remove, clear } = useEnquiryCoffees();
  const [state, formAction, pending] = useActionState(
    async (previous: EnquiryState, formData: FormData) => {
      const result = await sendEnquiry(previous, formData);
      if (result.status === "success") clear();
      return result;
    },
    initialState
  );
  const [chosenTopic, setTopic] = useState("");
  // Once a coffee is added, the topic defaults to buying coffee.
  const topic = chosenTopic || (coffees.length > 0 ? "order" : "");
  const errors = state.errors ?? {};
  const values = state.values;

  return (
    <section
      id="enquire"
      data-reveal
      className="mx-auto grid max-w-[1120px] scroll-mt-6 gap-10 px-6 section-y min-[900px]:grid-cols-[1fr_1.4fr] min-[900px]:gap-16"
    >
      <div>
        <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.4rem)] font-semibold tracking-[-0.02em]">
          Talk to the roaster
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          Stocking a cafe, sending a gift, or not sure which coffee suits your
          brewer? Send us a note. A real person reads every message and
          replies within one business day.
        </p>
        <p className="mt-6 text-ink/80">
          Or email{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-ink underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
          >
            {site.email}
          </a>
        </p>
      </div>

      {state.status === "success" ? (
        <div
          role="status"
          className="self-start rounded-ui border border-ink/15 p-8"
        >
          <p className="font-display text-[1.4rem] font-semibold">
            Message sent.
          </p>
          <p className="mt-2 leading-relaxed text-ink/80">{state.message}</p>
        </div>
      ) : (
        <form action={formAction} noValidate className="grid gap-5">
          {coffees.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-medium">Coffees you&rsquo;re asking about</p>
              <ul className="flex flex-wrap gap-2">
                {coffees.map((coffee) => (
                  <li
                    key={coffee}
                    className="inline-flex items-center gap-1 rounded-ui border border-ink/20 py-1 pr-1 pl-3 text-sm"
                  >
                    {coffee}
                    <input type="hidden" name="coffees" value={coffee} />
                    <button
                      type="button"
                      onClick={() => remove(coffee)}
                      aria-label={`Remove ${coffee}`}
                      className="inline-flex size-7 items-center justify-center rounded-ui text-muted transition-colors duration-200 hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <X aria-hidden="true" className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-5 min-[600px]:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                defaultValue={values?.name}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={fieldClass}
              />
              <FieldError id="name-error" text={errors.name} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={values?.email}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={fieldClass}
              />
              <FieldError id="email-error" text={errors.email} />
            </div>
          </div>

          <div>
            <label htmlFor="topic" className="mb-2 block text-sm font-medium">
              What&rsquo;s it about?
            </label>
            <Select name="topic" value={topic} onValueChange={setTopic} required>
              <SelectTrigger
                id="topic"
                aria-invalid={Boolean(errors.topic)}
                aria-describedby={errors.topic ? "topic-error" : undefined}
                className="w-full rounded-ui data-[size=default]:h-[50px] border-ink/20 px-3.5 py-3 text-base hover:border-ink/40 focus-visible:border-primary focus-visible:ring-0 data-placeholder:text-muted"
              >
                <SelectValue placeholder="Choose one" />
              </SelectTrigger>
              <SelectContent className="border border-ink/15">
                <SelectItem value="order" className="py-2 text-base">
                  Buying coffee
                </SelectItem>
                <SelectItem value="wholesale" className="py-2 text-base">
                  Wholesale for a cafe or office
                </SelectItem>
                <SelectItem value="gifts" className="py-2 text-base">
                  Gifts or a subscription
                </SelectItem>
                <SelectItem value="general" className="py-2 text-base">
                  Something else
                </SelectItem>
              </SelectContent>
            </Select>
            <FieldError id="topic-error" text={errors.topic} />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              Message
              {coffees.length > 0 && (
                <span className="font-normal text-muted"> (optional)</span>
              )}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              defaultValue={values?.message}
              required={coffees.length === 0}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${fieldClass} resize-y`}
            />
            <FieldError id="message-error" text={errors.message} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-11 items-center justify-center rounded-ui bg-primary px-6 text-[0.95rem] font-medium text-bg transition-colors duration-200 hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send enquiry"}
            </button>
            {state.status === "error" && (
              <p role="alert" className="text-sm text-primary">
                {state.message}
              </p>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
