// ─────────────────────────────────────────────────────────────
// Free-quote form (React island). Sends the entry to Gravity Forms through
// WPGraphQL (submitGfForm) on wp.capecorallawncare.com, then opens /thankyou/.
//
// Form + field IDs live in src/config/site.js → SITE.gravityForms.quote
// Used by QuoteForm.astro (home hero, contact page, popup, service pages).
// ─────────────────────────────────────────────────────────────
import { useId, useState } from "react";
import "./LeadForm.css";

const MUTATION = `mutation SubmitLeadForm($input: SubmitGfFormInput!) {
  submitGfForm(input: $input) { errors { id message } }
}`;

const PHONE = "(239) 323-0029";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const REQUIRED = ["name", "phone", "email"];

export const formatPhone = (value = "") => {
  let d = value.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (!d) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

export const validate = (name, value = "") => {
  const v = String(value).trim();
  if (name === "name") return v.length < 2 ? "Please enter your name." : "";
  if (name === "phone") return v.replace(/\D/g, "").length < 10 ? "Please enter a 10-digit phone number." : "";
  if (name === "email") return EMAIL_RE.test(v) ? "" : "Please enter a valid email address.";
  return "";
};

export const nameValue = (full, mode = "split") => {
  const name = full.trim();
  if (mode === "text") return { value: name };
  if (mode === "first") return { nameValues: { first: name } };
  const parts = name.split(/\s+/);
  return { nameValues: { first: parts.shift() || "", last: parts.join(" ") } };
};

export async function submitToGravityForms(endpoint, formId, fieldValues) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: MUTATION, variables: { input: { id: Number(formId), fieldValues } } }),
  });
  const json = await res.json().catch(() => ({}));
  const errs = [...(json.errors ?? []), ...(json.data?.submitGfForm?.errors ?? [])];
  if (!res.ok || errs.length) {
    console.error("Gravity Forms error:", errs);
    throw new Error(errs.map((e) => e.message).join(" ") || `Request failed (${res.status})`);
  }
}

export default function LeadForm({ endpoint = "", config, services = [], compact = false, submitLabel = "Get My Free Quote", defaultService = "" }) {
  const uid = useId();
  const F = config.fields;
  const [data, setData] = useState({ name: "", phone: "", email: "", service: defaultService, message: "", cclc_hp: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [alert, setAlert] = useState("");
  const sending = status === "sending";

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = name === "phone" ? formatPhone(value) : value;
    setData((d) => ({ ...d, [name]: next }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validate(name, next) }));
  };
  const onBlur = (e) => {
    const { name, value } = e.target;
    if (REQUIRED.includes(name)) setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = Object.fromEntries(REQUIRED.map((k) => [k, validate(k, data[k])]).filter(([, v]) => v));
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    // Honeypot: hidden from people; only bots fill it in
    if (data.cclc_hp) {
      window.location.href = "/thankyou/";
      return;
    }
    if (!endpoint) {
      setAlert("This form isn't connected yet. Set PUBLIC_WORDPRESS_API_URL in your .env file.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setAlert("");
    const fieldValues = [
      { id: F.name, ...nameValue(data.name, config.nameMode) },
      { id: F.phone, value: formatPhone(data.phone) },
      { id: F.email, emailValues: { value: data.email.trim() } },
      ...(F.service ? [{ id: F.service, value: data.service || "Not sure yet" }] : []),
      { id: F.message, value: data.message.trim() },
    ];
    try {
      await submitToGravityForms(endpoint, config.formId, fieldValues);
      try { sessionStorage.setItem("lead_submitted", "1"); } catch {}
      window.location.href = "/thankyou/";
    } catch (err) {
      setAlert(`Sorry, that didn't go through. Please try again or call us at ${PHONE}.`);
      setStatus("error");
    }
  }

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: data[name],
    onChange,
    onBlur,
    disabled: sending,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
  });
  const err = (name) => errors[name] && <span className="lead-form__err" id={`${uid}-${name}-err`}>{errors[name]}</span>;

  return (
    <form className="form lead-form" onSubmit={onSubmit} noValidate>
      <label htmlFor={`${uid}-name`}>Full name<input {...field("name")} type="text" autoComplete="name" placeholder="First and last name" />{err("name")}</label>
      <div className="form-row">
        <label htmlFor={`${uid}-phone`}>Phone<input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="(239) 555-1234" />{err("phone")}</label>
        <label htmlFor={`${uid}-email`}>Email<input {...field("email")} type="email" autoComplete="email" placeholder="you@example.com" />{err("email")}</label>
      </div>
      {F.service && services.length > 0 && (
        <label htmlFor={`${uid}-service`}>What do you need?
          <select {...field("service")}>
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      )}
      <label htmlFor={`${uid}-message`}>Tell us about your yard
        <textarea {...field("message")} rows={compact ? 3 : 4} placeholder="Address or neighborhood, lot size, how often, anything else" />
      </label>

      <div className="lead-form__hp" aria-hidden="true">
        <label>Leave this empty<input name="cclc_hp" tabIndex={-1} autoComplete="new-password" value={data.cclc_hp} onChange={onChange} /></label>
      </div>

      {status === "error" && <p className="lead-form__alert" role="alert">{alert}</p>}
      <button type="submit" className="btn btn--orange btn--block lead-form__submit" disabled={sending}>
        {sending ? "Sending…" : submitLabel}
      </button>
      <p className="form-fine">
        Free, no-obligation quote. By submitting, you agree we may contact you about your request. See our <a href="/privacy-policy/">Privacy Policy</a>.
      </p>
    </form>
  );
}
