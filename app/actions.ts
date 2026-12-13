"use server";

import { coffeeNames } from "@/lib/coffees";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "topic" | "message", string>>;
  // What the visitor typed, so the form can keep it after an error.
  values?: { name: string; email: string; message: string };
};

const topics = ["order", "wholesale", "gifts", "general"];

export async function sendEnquiry(
  _previous: EnquiryState,
  formData: FormData
): Promise<EnquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  // Coffees added from the product cards. Only known names are kept.
  const coffees = formData
    .getAll("coffees")
    .map(String)
    .filter((coffee) => coffeeNames.includes(coffee));

  const errors: EnquiryState["errors"] = {};
  if (!name) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter an email address we can reply to.";
  if (!topics.includes(topic)) errors.topic = "Please choose what it's about.";
  // A message is optional when the visitor has added coffees.
  if (coffees.length === 0 && message.length < 10)
    errors.message = "Please write a little more so we can help.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "A few details need fixing.",
      errors,
      values: { name, email, message },
    };
  }

  // TODO: send this to Ember's inbox with an email service. Until then the
  // enquiry is only logged on the server.
  console.log("New enquiry", { name, email, topic, coffees, message });

  return {
    status: "success",
    message: `Thanks, ${name}. We've got your message and will reply within one business day.`,
  };
}
