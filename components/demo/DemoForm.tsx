"use client";

import { AnimatePresence, m } from "framer-motion";
import { useActionState, useEffect, useRef } from "react";
import { requestDemo, type DemoState } from "@/app/demo/actions";
import { Icon } from "@/components/icons/Icon";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

const roles = ["Kitchen staff", "Servers", "Bar and hosts", "Managers"];
const locations = ["1", "2–3", "4–10", "More than 10"];

const field =
  "h-12 w-full rounded-xl border border-line-strong bg-white px-3.5 text-base text-ink placeholder:text-ink-muted focus-visible:border-transparent focus-visible:outline-offset-1 aria-invalid:border-error";
const label = "text-sm text-ink";
const errorText = "text-sm text-error";

export function DemoForm() {
  const [state, action, pending] = useActionState<DemoState, FormData>(requestDemo, { status: "idle" });
  const doneRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const v = state.values;

  // Move focus to the first field with an error. (The confirmation takes
  // focus itself when it appears, after the form has faded out.)
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  return (
    <div id="demo-form" className="scroll-mt-24 rounded-card bg-white p-5 shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-40px_rgb(55_8_8/0.35)] sm:p-9 lg:sticky lg:top-24">
      <AnimatePresence mode="wait" initial={false}>
        {state.status === "sent" ? (
          <m.div
            key="done"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onAnimationStart={() => doneRef.current?.focus()}
            className="px-2 py-6 text-center"
          >
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-agave text-white">
              <Icon name="check" size={26} weight={2.4} />
            </span>
            <h2 ref={doneRef} tabIndex={-1} className="mt-4.5 text-h4 leading-tight outline-none">
              Thanks, {state.first}.
            </h2>
            <p className="mt-3 text-lead text-ink-soft">
              We&apos;ll email {v?.email} within one working day with a few times for your demo.
            </p>
            <ButtonLink href="/" variant="outline" className="mt-6">
              Back to baysics
            </ButtonLink>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            action={action}
            noValidate
            aria-labelledby="demo-form-title"
            exit={{ opacity: 0, y: -8 }}
          >
            <h2 id="demo-form-title" className="text-h4 leading-tight">
              Request a demo
            </h2>
            <p className="mt-1.5 text-base text-ink-soft">Takes about two minutes.</p>

            <div className="grid gap-x-3.5 sm:grid-cols-2">
              <div className="mt-4 flex flex-col gap-1.5">
                <label htmlFor="dn" className={label}>
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="dn"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  defaultValue={v?.name}
                  aria-invalid={!!state.errors?.name}
                  aria-describedby={state.errors?.name ? "dn-err" : undefined}
                  className={field}
                />
                {state.errors?.name && (
                  <span id="dn-err" role="alert" className={errorText}>
                    {state.errors.name}
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-col gap-1.5">
                <label htmlFor="dr" className={label}>
                  Restaurant
                </label>
                <input
                  id="dr"
                  name="restaurant"
                  type="text"
                  autoComplete="organization"
                  defaultValue={v?.restaurant}
                  className={field}
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              <label htmlFor="de" className={label}>
                Work email <span aria-hidden="true">*</span>
              </label>
              <input
                id="de"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                defaultValue={v?.email}
                aria-invalid={!!state.errors?.email}
                aria-describedby={state.errors?.email ? "de-err" : undefined}
                className={field}
              />
              {state.errors?.email && (
                <span id="de-err" role="alert" className={errorText}>
                  {state.errors.email}
                </span>
              )}
            </div>

            <div className="grid gap-x-3.5 sm:grid-cols-2">
              <div className="mt-4 flex flex-col gap-1.5">
                <label htmlFor="dp" className={label}>
                  Phone (optional)
                </label>
                <input id="dp" name="phone" type="tel" autoComplete="tel" defaultValue={v?.phone} className={field} />
              </div>
              <div className="mt-4 flex flex-col gap-1.5">
                <label htmlFor="dl" className={label}>
                  Locations
                </label>
                <select id="dl" name="locations" defaultValue={v?.locations ?? "1"} className={field}>
                  {locations.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="mt-4">
              <legend className={label}>Who would you train?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {roles.map((r) => (
                  <label key={r} className="cursor-pointer">
                    <input
                      type="checkbox"
                      name="roles"
                      value={r}
                      defaultChecked={v?.roles.includes(r)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm text-ink transition-colors md:h-10",
                        "peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream",
                        "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue",
                        "hover:border-ink",
                      )}
                    >
                      {r}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="mt-4.5 flex items-start gap-2.5 text-sm leading-normal text-ink-soft">
              <input
                type="checkbox"
                name="updates"
                value="yes"
                defaultChecked={v?.updates}
                className="size-6 flex-none accent-ink"
              />
              Send me occasional baysics updates. You can unsubscribe any time.
            </label>

            <Button type="submit" size="lg" disabled={pending} className="mt-6 w-full">
              {pending ? "Sending…" : "Request my demo"}
            </Button>

            <p className="mt-3 text-center text-sm text-ink-soft">
              * Required. We only use your details to set up your demo. See our{" "}
              <a href={site.privacyUrl} className="text-ink underline underline-offset-2">
                privacy policy
              </a>
              .
            </p>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
