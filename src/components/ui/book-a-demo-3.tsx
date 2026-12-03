import { useId, useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  Blocks,
  Building2,
  Check,
  ChevronDown,
  Globe,
  Layers,
  ListPlus,
  LoaderCircle,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Send,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { isPossiblePhoneNumber, type Country } from "react-phone-number-input";
import { CurrencyCombobox } from "@/components/contact/currency-combobox";
import { contactHref } from "@/components/hero/contact";
import { PhoneInput } from "@/components/reui/phone-input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const control =
  "mt-2 min-h-12 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-950 caret-green-800 placeholder:text-stone-500 hover:border-stone-400 focus-visible:border-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800";

const selectTriggerClass =
  "mt-2 min-h-12 data-[size=default]:h-12 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-sm font-normal text-stone-950 shadow-none hover:border-stone-400 hover:bg-stone-50/50 focus-visible:border-green-800 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 data-[state=open]:border-green-800 data-placeholder:text-stone-500 [&>svg]:text-stone-500";

const selectContentClass =
  "rounded-xl border border-stone-200 bg-white text-stone-950 shadow-lg shadow-stone-900/10 ring-1 ring-stone-950/5";

const selectItemClass =
  "cursor-pointer rounded-lg py-2 pr-8 pl-2.5 text-sm text-stone-900 focus:bg-green-50 focus:text-green-950 [&_svg]:text-stone-500 focus:[&_svg]:text-green-800";

const selectClearItemClass =
  "cursor-pointer rounded-lg py-2 pr-8 pl-2.5 text-sm text-stone-500 focus:bg-stone-100 focus:text-stone-900";

const webUrlPattern = "[Hh][Tt][Tt][Pp][Ss]?://.+";
const CLEAR_VALUE = "__clear__";

const prompts = [
  "Tell me what you’re building and who it’s for.",
  "Share any goals, deadlines, or work already in progress.",
  "I’ll follow up so we can talk through next steps.",
];

const preferredContactOptions = [
  { value: "Email", label: "Email", icon: Mail },
  { value: "Phone call", label: "Phone call", icon: Phone },
  { value: "WhatsApp", label: "WhatsApp", icon: MessageCircle },
] as const;

const projectTypeOptions = [
  { value: "Website or web app", label: "Website or web app", icon: Globe },
  { value: "Redesign or rebuild", label: "Redesign or rebuild", icon: RefreshCw },
  { value: "Feature or integration", label: "Feature or integration", icon: Blocks },
  { value: "Maintenance or support", label: "Maintenance or support", icon: Wrench },
  { value: "Other", label: "Other", icon: Layers },
] as const;

const teamSizeOptions = [
  { value: "1–10", label: "1–10 people", hint: "Small team", icon: Users },
  { value: "11–50", label: "11–50 people", hint: "Growing", icon: Users },
  { value: "51–200", label: "51–200 people", hint: "Mid-size", icon: Building2 },
  { value: "201+", label: "201+ people", hint: "Enterprise", icon: Building2 },
] as const;

type Status = { kind: "idle" | "sending" | "success" | "error"; message: string };

export function Bookademo3() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<Country>();
  const [phoneError, setPhoneError] = useState("");
  const [phoneReset, setPhoneReset] = useState(0);
  const [preferredContact, setPreferredContact] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budgetCurrency, setBudgetCurrency] = useState("USD");
  const [teamSize, setTeamSize] = useState("");

  const phoneId = useId();
  const preferredContactId = useId();
  const projectTypeId = useId();
  const budgetId = useId();
  const budgetCurrencyId = useId();
  const teamSizeId = useId();

  const sending = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useLayoutEffect(() => {
    // The lazy-loaded home page can mount after the browser resolves the fragment.
    if (window.location.hash === "#contact") {
      sectionRef.current?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const prefersPhone = preferredContact === "Phone call" || preferredContact === "WhatsApp";
    if ((phone || prefersPhone) && !isPossiblePhoneNumber(phone)) {
      setPhoneError(
        prefersPhone
          ? "Enter a complete phone number for your preferred contact method."
          : "Check the country code and enter a complete phone number.",
      );
      form.ownerDocument.getElementById(phoneId)?.focus();
      return;
    }
    sending.current = true;
    const fallback = "Your message could not be sent. Try again or email me directly.";
    setStatus({ kind: "sending", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          phone,
          phoneCountry,
          preferredContact,
          projectType,
          budgetCurrency,
          teamSize,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setStatus({
          kind: "error",
          message: typeof result?.error === "string" ? result.error : fallback,
        });
        return;
      }
      form.reset();
      setPhone("");
      setPhoneCountry(undefined);
      setPhoneReset((current) => current + 1);
      setPreferredContact("");
      setProjectType("");
      setBudgetCurrency("USD");
      setTeamSize("");
      setStatus({
        kind: "success",
        message: result.copySent
          ? "Message sent. Check your inbox for a copy."
          : "Message sent. I received your inquiry, but couldn’t email you a copy.",
      });
    } catch {
      setStatus({ kind: "error", message: fallback });
    } finally {
      sending.current = false;
    }
  }

  const busy = status.kind === "sending";
  const needsPhoneNotice =
    (preferredContact === "Phone call" || preferredContact === "WhatsApp") && !phone;

  return (
    <section
      ref={sectionRef}
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative z-20 flex min-h-svh items-center bg-stone-50 px-6 pt-24 pb-16 font-sans text-stone-950 selection:bg-green-200 selection:text-green-950 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-green-800 md:px-10 md:pt-28 md:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 xl:gap-20">
        <div>
          <h2 id="contact-heading" className="max-w-[12ch] font-sans text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl">
            Let’s build <span className="text-green-800">together.</span>
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-stone-700">
            Have a web project in mind? Tell me a little about it and let’s see how I can help.
          </p>
          <ul role="list" className="mt-7 grid max-w-sm gap-4 border-t border-stone-300 pt-6 text-sm leading-relaxed text-stone-700">
            {prompts.map((prompt) => (
              <li key={prompt} className="flex items-start gap-3">
                <Check aria-hidden="true" className="size-5 shrink-0 rounded-full bg-green-100 p-0.5 text-green-900" />
                {prompt}
              </li>
            ))}
          </ul>
          <a href={contactHref} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-green-800 underline decoration-green-800/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800">
            Email me directly <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <form aria-labelledby="contact-form-heading" onSubmit={submit} className="rounded-2xl border border-stone-300 bg-white p-5 sm:p-6">
          <h3 id="contact-form-heading" className="font-sans text-2xl font-semibold tracking-tight">Tell me about your project</h3>
          <fieldset disabled={busy} className="mt-5 min-w-0 space-y-4 disabled:opacity-75">
            <fieldset className="min-w-0">
              <legend className="mb-4 text-base font-semibold">Your contact details</legend>
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
                <label className="text-sm font-medium">
                  Full name
                  <input name="name" autoComplete="name" maxLength={100} className={control} required />
                </label>
                <label className="text-sm font-medium">
                  Email
                  <input name="email" type="email" autoComplete="email" maxLength={254} className={control} required />
                </label>
                <div className="min-w-0 text-sm font-medium">
                  <label htmlFor={phoneId}>Phone number <span className="font-normal text-stone-600">(optional)</span></label>
                  <PhoneInput
                    key={phoneReset}
                    id={phoneId}
                    value={phone}
                    onChange={(value) => { setPhone(value); setPhoneError(""); }}
                    onCountryChange={setPhoneCountry}
                    autoComplete="tel"
                    disabled={busy}
                    aria-invalid={Boolean(phoneError) || undefined}
                    aria-describedby={phoneError ? `${phoneId}-error` : undefined}
                    className="mt-2 *:min-h-12 *:border-stone-300 *:shadow-none [&_[data-slot=combobox-trigger]]:rounded-s-lg [&_[data-slot=combobox-trigger]]:hover:border-stone-400 [&_[data-slot=input]]:rounded-e-lg [&_[data-slot=input]]:text-base [&_[data-slot=input]]:caret-green-800 [&_[data-slot=input]]:hover:border-stone-400 [&_[data-slot=input]]:focus-visible:border-green-800 [&_[data-slot=input]]:focus-visible:ring-green-800/20 [&_[data-slot=combobox-trigger]]:focus-visible:border-green-800 [&_[data-slot=combobox-trigger]]:focus-visible:ring-green-800/20"
                  />
                  {phoneError && <p id={`${phoneId}-error`} role="alert" className="mt-2 font-normal text-red-800">{phoneError}</p>}
                </div>
                <label className="text-sm font-medium">
                  Job title <span className="font-normal text-stone-600">(optional)</span>
                  <input name="jobTitle" autoComplete="organization-title" maxLength={100} className={control} />
                </label>
                <label className="text-sm font-medium">
                  Company <span className="font-normal text-stone-600">(optional)</span>
                  <input name="company" autoComplete="organization" maxLength={150} className={control} />
                </label>
                <label className="text-sm font-medium">
                  Company website <span className="font-normal text-stone-600">(optional)</span>
                  <input name="companyWebsite" type="url" autoComplete="url" pattern={webUrlPattern} title="Enter a website starting with https:// or http://" maxLength={512} placeholder="https://example.com" className={control} />
                </label>
              </div>
            </fieldset>

            <details onToggle={() => lenis?.resize()} className="group border-y border-green-800/20 bg-green-50/80">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2.5 px-4 py-2 text-sm font-semibold text-green-900 hover:bg-green-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 [&::-webkit-details-marker]:hidden">
                <ListPlus aria-hidden="true" className="size-4 shrink-0" />
                <span className="flex-1">Client and project details <span className="font-normal text-green-800">(optional)</span></span>
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
              </summary>
              <div className="space-y-4 border-t border-green-800/15 p-4">
                <fieldset className="min-w-0">
                  <legend className="mb-2 text-sm font-semibold text-green-900">Client details</legend>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <label className="text-sm font-medium">
                      City and country
                      <input name="location" maxLength={150} placeholder="e.g. Cairo, Egypt" className={control} />
                    </label>
                    <label className="text-sm font-medium">
                      Professional profile
                      <input name="profileUrl" type="url" pattern={webUrlPattern} title="Enter a link starting with https:// or http://" maxLength={512} placeholder="LinkedIn or portfolio" className={control} />
                    </label>
                    <div className="min-w-0 text-sm font-medium">
                      <label htmlFor={preferredContactId}>Preferred contact method</label>
                      <Select
                        value={preferredContact}
                        onValueChange={(next) => {
                          setPreferredContact(next === CLEAR_VALUE ? "" : next);
                          setPhoneError("");
                        }}
                        disabled={busy}
                      >
                        <SelectTrigger id={preferredContactId} className={selectTriggerClass}>
                          <SelectValue placeholder="No preference" />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          <SelectGroup>
                            <SelectLabel className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                              Preferred channel
                            </SelectLabel>
                            {preferredContactOptions.map(({ value, label, icon: Icon }) => (
                              <SelectItem key={value} value={value} className={selectItemClass}>
                                <Icon aria-hidden="true" className="size-4 shrink-0" />
                                <span>{label}</span>
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          {preferredContact && (
                            <>
                              <SelectSeparator className="my-1 bg-stone-200" />
                              <SelectItem value={CLEAR_VALUE} className={selectClearItemClass}>
                                <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
                                <span>No preference</span>
                              </SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <span
                        className={`mt-1.5 block text-xs font-normal ${
                          needsPhoneNotice ? "font-medium text-green-900" : "text-stone-600"
                        }`}
                      >
                        Phone or WhatsApp needs a number.
                      </span>
                    </div>
                  </div>
                </fieldset>
                <fieldset className="min-w-0">
                  <legend className="mb-2 text-sm font-semibold text-green-900">Project planning</legend>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="min-w-0 text-sm font-medium">
                      <label htmlFor={projectTypeId}>Project type</label>
                      <Select
                        value={projectType}
                        onValueChange={(next) => setProjectType(next === CLEAR_VALUE ? "" : next)}
                        disabled={busy}
                      >
                        <SelectTrigger id={projectTypeId} className={selectTriggerClass}>
                          <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                        <SelectContent className={selectContentClass}>
                          <SelectGroup>
                            <SelectLabel className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                              Scope
                            </SelectLabel>
                            {projectTypeOptions.map(({ value, label, icon: Icon }) => (
                              <SelectItem key={value} value={value} className={selectItemClass}>
                                <Icon aria-hidden="true" className="size-4 shrink-0" />
                                <span>{label}</span>
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          {projectType && (
                            <>
                              <SelectSeparator className="my-1 bg-stone-200" />
                              <SelectItem value={CLEAR_VALUE} className={selectClearItemClass}>
                                Clear selection
                              </SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="min-w-0 text-sm font-medium">
                      <label htmlFor={budgetId}>Estimated budget</label>
                      <div className="grid grid-cols-[minmax(0,1fr)_5.75rem] gap-2">
                        <input id={budgetId} name="budget" maxLength={80} placeholder="Amount" className={control} />
                        <CurrencyCombobox
                          id={budgetCurrencyId}
                          value={budgetCurrency}
                          onValueChange={setBudgetCurrency}
                          disabled={busy}
                        />
                      </div>
                    </div>
                    <label className="text-sm font-medium">
                      Target timeline
                      <input name="timeline" maxLength={120} placeholder="e.g. 8 weeks" className={control} />
                    </label>
                  </div>
                </fieldset>
              </div>
            </details>

            <div className="grid gap-x-5 gap-y-4 border-t border-stone-200 pt-4 sm:grid-cols-2">
              <div className="min-w-0 text-sm font-medium">
                <label htmlFor={teamSizeId}>
                  Team size <span className="font-normal text-stone-600">(optional)</span>
                </label>
                <Select
                  value={teamSize}
                  onValueChange={(next) => setTeamSize(next === CLEAR_VALUE ? "" : next)}
                  disabled={busy}
                >
                  <SelectTrigger id={teamSizeId} className={selectTriggerClass}>
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent className={selectContentClass}>
                    <SelectGroup>
                      <SelectLabel className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                        Organization size
                      </SelectLabel>
                      {teamSizeOptions.map(({ value, label, hint, icon: Icon }) => (
                        <SelectItem key={value} value={value} className={selectItemClass}>
                          <Icon aria-hidden="true" className="size-4 shrink-0" />
                          <span>{label}</span>
                          <span className="ml-1 text-xs text-stone-400">· {hint}</span>
                        </SelectItem>
                      ))}
                    </SelectGroup>
                    {teamSize && (
                      <>
                        <SelectSeparator className="my-1 bg-stone-200" />
                        <SelectItem value={CLEAR_VALUE} className={selectClearItemClass}>
                          Clear selection
                        </SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <label className="text-sm font-medium">
                How did you find me? <span className="font-normal text-stone-600">(optional)</span>
                <input name="referral" maxLength={250} className={control} />
              </label>
            </div>

            <label className="block text-sm font-medium">
              Project details
              <textarea name="message" rows={3} maxLength={3000} placeholder="What would you like to build?" className={`${control} resize-y`} required />
            </label>
            <div hidden>
              <label>Leave this blank <input name="website" autoComplete="off" tabIndex={-1} /></label>
            </div>

            <button type="submit" className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white hover:bg-green-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800 disabled:cursor-wait sm:w-auto">
              {busy ? "Sending…" : "Send message"}
              {busy ? <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" /> : <Send aria-hidden="true" className="size-4" />}
            </button>
          </fieldset>
          <p role="status" className={`mt-3 text-sm leading-relaxed ${status.kind === "error" ? "text-red-800" : "text-green-900"}`}>
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
