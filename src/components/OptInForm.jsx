// ─────────────────────────────────────────────────────────────
// SMS opt-in form for /opt-in/ (React island).
// Sends to its own Gravity Form (SITE.gravityForms.optIn).
// In WordPress, each consent box is either a Checkbox field with ONE choice (value "Yes"),
// or a Consent field. Set consentType in SITE.gravityForms.optIn to match.
// Neither box is pre-checked, and consent is never required to buy.
// ─────────────────────────────────────────────────────────────
import { useId, useState } from "react";
import {
  formatPhone,
  validate,
  nameValue,
  submitToGravityForms,
} from "./LeadForm.jsx";
import "./LeadForm.css";

const REQUIRED = ["name", "phone", "email"];

// ── Consent wording ─────────────────────────────────────────
// These must match the current opt-in page WORD FOR WORD (carrier/TCPA compliance).
// During the side-by-side check, paste the exact text from the live page over these two lines.
const MARKETING_CONSENT =
  "By submitting this form and signing up for text messages, you consent to receive recurring marketing SMS and MMS messages from Cape Coral Lawn Care at the number provided, including messages sent by an automatic telephone dialing system.";
const ALERTS_CONSENT =
  "By submitting this form and signing up for text messages, you consent to receive recurring account alert SMS and MMS messages from Cape Coral Lawn Care at the number provided, including messages sent by an automatic telephone dialing system.";
const LEGAL = (
  <>
    Consent is not a condition of purchase. Message frequency varies. Message
    and data rates may apply. Reply STOP to opt out or HELP for help. See our{" "}
    <a href="/terms-of-service/">Terms of Service</a>,{" "}
    <a href="/privacy-policy/">Privacy Policy</a> and{" "}
    <a href="/mobile-terms/">Mobile Terms</a>.
  </>
);

export default function OptInForm({
  endpoint = "",
  config,
  businessName = "Cape Coral Lawn Care",
}) {
  const uid = useId();
  const F = config.fields;
  const [data, setData] = useState({
    name: "",
    phone: "",
    email: "",
    marketing: false,
    alerts: false,
    cclc_hp: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [alert, setAlert] = useState("");
  const sending = status === "sending";

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    const next =
      type === "checkbox"
        ? checked
        : name === "phone"
          ? formatPhone(value)
          : value;
    setData((d) => ({ ...d, [name]: next }));
    if (errors[name] || errors.consent)
      setErrors((er) => ({ ...er, [name]: undefined, consent: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = Object.fromEntries(
      REQUIRED.map((k) => [k, validate(k, data[k])]).filter(([, v]) => v),
    );
    if (!data.marketing && !data.alerts)
      found.consent = "Please check at least one box to sign up for texts.";
    setErrors(found);
    if (Object.keys(found).length) return;
    if (data.cclc_hp) {
      window.location.href = "/thankyou/";
      return;
    }
    if (!endpoint) {
      setAlert("This form isn't connected yet.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    // Consent fields: config.consentType = "checkbox" (GF Checkbox field with one choice) or "consent" (GF Consent field)
    const box = (id, on) => {
      if (!on) return [];
      if (config.consentType === "consent") return [{ id, value: "1" }];
      return [
        {
          id,
          checkboxValues: [
            {
              inputId: Number(`${id}.1`),
              value: config.checkboxValue || "Yes",
            },
          ],
        },
      ];
    };
    try {
      await submitToGravityForms(endpoint, config.formId, [
        { id: F.name, ...nameValue(data.name, config.nameMode) },
        { id: F.phone, value: formatPhone(data.phone) },
        { id: F.email, emailValues: { value: data.email.trim() } },
        ...box(F.marketingConsent, data.marketing),
        ...box(F.alertsConsent, data.alerts),
      ]);
      window.location.href = "/thankyou/?optin=1";
    } catch (err) {
      console.error("[OptInForm]", err);
      setAlert(
        err?.message
          ? `Sorry, that didn't go through: ${err.message}`
          : "Sorry, that didn't go through. Please try again.",
      );
      setStatus("error");
    }
  }

  const input = (name, props) => (
    <input
      id={`${uid}-${name}`}
      name={name}
      value={data[name]}
      onChange={onChange}
      disabled={sending}
      aria-invalid={errors[name] ? true : undefined}
      {...props}
    />
  );

  return (
    <form className="form lead-form" onSubmit={onSubmit} noValidate>
      <label htmlFor={`${uid}-name`}>
        Name
        {input("name", {
          type: "text",
          autoComplete: "name",
          placeholder: "First Last",
        })}
        {errors.name && <span className="lead-form__err">{errors.name}</span>}
      </label>
      <div className="form-row">
        <label htmlFor={`${uid}-phone`}>
          Phone
          {input("phone", {
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            placeholder: "(239) 555-1234",
          })}
          {errors.phone && (
            <span className="lead-form__err">{errors.phone}</span>
          )}
        </label>
        <label htmlFor={`${uid}-email`}>
          Email
          {input("email", {
            type: "email",
            autoComplete: "email",
            placeholder: "you@example.com",
          })}
          {errors.email && (
            <span className="lead-form__err">{errors.email}</span>
          )}
        </label>
      </div>

      <label className="consent">
        <input
          type="checkbox"
          name="marketing"
          checked={data.marketing}
          onChange={onChange}
          disabled={sending}
        />
        <span>
          <strong>Consent</strong>
          {MARKETING_CONSENT} {LEGAL}
        </span>
      </label>
      <label className="consent">
        <input
          type="checkbox"
          name="alerts"
          checked={data.alerts}
          onChange={onChange}
          disabled={sending}
        />
        <span>
          <strong>Consent</strong>
          {ALERTS_CONSENT} {LEGAL}
        </span>
      </label>
      {errors.consent && (
        <span className="lead-form__err">{errors.consent}</span>
      )}

      <div className="lead-form__hp" aria-hidden="true">
        <label>
          Leave empty
          <input
            name="cclc_hp"
            tabIndex={-1}
            autoComplete="new-password"
            value={data.cclc_hp}
            onChange={onChange}
          />
        </label>
      </div>
      {status === "error" && (
        <p className="lead-form__alert" role="alert">
          {alert}
        </p>
      )}
      <button
        type="submit"
        className="btn btn--blue btn--block lead-form__submit"
        disabled={sending}
      >
        {sending ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
