"use server";

export type DemoState = {
  status: "idle" | "error" | "sent";
  errors?: { name?: string; email?: string };
  values?: { name: string; restaurant: string; email: string; phone: string; locations: string; roles: string[]; updates: boolean };
  first?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function requestDemo(_prev: DemoState, formData: FormData): Promise<DemoState> {
  const values = {
    name: String(formData.get("name") ?? "").trim().slice(0, 120),
    restaurant: String(formData.get("restaurant") ?? "").trim().slice(0, 160),
    email: String(formData.get("email") ?? "").trim().slice(0, 200),
    phone: String(formData.get("phone") ?? "").trim().slice(0, 40),
    locations: String(formData.get("locations") ?? "1"),
    roles: formData.getAll("roles").map(String).slice(0, 4),
    updates: formData.get("updates") === "yes",
  };

  const errors: DemoState["errors"] = {};
  if (!values.name) errors.name = "Add your name so we know who to email.";
  if (!EMAIL.test(values.email)) errors.email = "Enter an email like you@restaurant.com.";
  if (errors.name || errors.email) return { status: "error", errors, values };

  // TODO before launch: send the request to your inbox or CRM here
  // (for example with Resend, Postmark or a HubSpot form). Under CASL,
  // only add the person to marketing emails when `values.updates` is true.

  return { status: "sent", first: values.name.split(/\s+/)[0], values };
}
