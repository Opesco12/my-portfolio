import {
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import { motion } from "framer-motion";

type ContactStatus = "idle" | "submitting" | "success" | "error";

type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
  _gotcha: string;
};

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const initialFields: ContactFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (name: FieldName, value: string): string | undefined => {
  const trimmed = value.trim();

  if (name === "name" && !trimmed) {
    return "Enter your name.";
  }
  if (name === "email") {
    if (!trimmed) return "Enter your email address.";
    if (!emailPattern.test(trimmed)) return "Enter a valid email address.";
  }
  if (name === "subject" && !trimmed) {
    return "Enter a subject.";
  }
  if (name === "message" && !trimmed) {
    return "Enter a short message about your project.";
  }

  return undefined;
};

const Contact = () => {
  const [fields, setFields] = useState<ContactFields>(initialFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));

    if (name !== "_gotcha" && touched[name as FieldName]) {
      const fieldName = name as FieldName;
      setErrors((prev) => ({
        ...prev,
        [fieldName]: validateField(fieldName, value),
      }));
    }
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const fieldName = event.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    setErrors((prev) => ({
      ...prev,
      [fieldName]: validateField(fieldName, event.target.value),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fieldNames: FieldName[] = ["name", "email", "subject", "message"];
    const nextErrors: FieldErrors = {};
    let firstInvalid: FieldName | null = null;

    fieldNames.forEach((fieldName) => {
      const error = validateField(fieldName, fields[fieldName]);
      if (error) {
        nextErrors[fieldName] = error;
        if (!firstInvalid) firstInvalid = fieldName;
      }
    });

    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(nextErrors);

    if (firstInvalid) {
      const invalidElement = event.currentTarget.elements.namedItem(
        firstInvalid,
      ) as HTMLElement | null;
      invalidElement?.focus();
      return;
    }

    setContactStatus("submitting");

    try {
      const response = await fetch("https://formspree.io/f/mzezjwdb", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fields),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFields(initialFields);
      setErrors({});
      setTouched({});
      setContactStatus("success");
    } catch {
      setContactStatus("error");
    }
  };

  const inputBaseClass =
    "w-full rounded-[8px] border bg-navy px-4 py-3 text-base text-cream placeholder:text-mist transition-colors duration-200";

  return (
    <section
      id="contact"
      data-surface="dark"
      className="bg-night px-5 py-16 text-cream sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-cream sm:text-4xl md:text-5xl"
          >
            Tell me about your project.
          </motion.h2>
          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-mist">
            Roles, freelance work or collaborations. I reply by email.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-12 max-w-3xl space-y-6"
        >
          <input
            type="text"
            name="_gotcha"
            value={fields._gotcha}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-cream"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={fields.name}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "contact-name-error" : undefined
                }
                placeholder="Jane Okafor"
                className={`mt-2 ${inputBaseClass} ${
                  errors.name ? "border-error" : "border-mist"
                }`}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-2 text-sm text-error"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-cream"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={fields.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
                inputMode="email"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                placeholder="you@example.com"
                className={`mt-2 ${inputBaseClass} ${
                  errors.email ? "border-error" : "border-mist"
                }`}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-2 text-sm text-error"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-medium text-cream"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={fields.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              placeholder="Web portal or mobile app"
              className={`mt-2 ${inputBaseClass} ${
                errors.subject ? "border-error" : "border-mist"
              }`}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                className="mt-2 text-sm text-error"
              >
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-cream"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={fields.message}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              placeholder="Project scope, platform, or timeline"
              className={`mt-2 ${inputBaseClass} ${
                errors.message ? "border-error" : "border-mist"
              }`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-2 text-sm text-error"
              >
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={contactStatus === "submitting"}
              className="inline-flex min-h-11 min-w-[10.5rem] items-center justify-center rounded-full bg-cream px-6 py-3 text-base font-medium text-night transition-colors duration-200 hover:bg-surface active:bg-line disabled:cursor-not-allowed disabled:opacity-65"
            >
              {contactStatus === "submitting" ? "Sending…" : "Send message"}
            </button>
          </div>

          <div
            aria-live="polite"
            className="min-h-6 text-base"
          >
            {contactStatus === "success" && (
              <p className="font-medium text-success">
                Your message has been sent. I’ll reply by email.
              </p>
            )}
            {contactStatus === "error" && (
              <p className="font-medium text-error">
                Your message could not be sent. Try again or{" "}
                <a
                  href="mailto:oyelekemmanuel@gmail.com"
                  className="text-cream underline underline-offset-4 transition-colors duration-200 hover:text-mist"
                >
                  email me directly
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
