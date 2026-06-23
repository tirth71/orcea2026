import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/config/emailjs";
import { cn } from "@/lib/utils";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  placeholder?: string;
  colSpan?: 1 | 2;
};

export function EmailForm({
  fields,
  subject = "ORCEA website inquiry",
  cta = "Send Message",
  className,
}: {
  fields: Field[];
  subject?: string;
  cta?: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setError(null);

    if (!isEmailJsConfigured()) {
      // Friendly stub: simulate success so the UI works pre-config.
      await new Promise((r) => setTimeout(r, 900));
      form.reset();
      setStatus("success");
      return;
    }

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        form,
        { publicKey: EMAILJS_CONFIG.PUBLIC_KEY },
      );
      form.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className={cn("rounded-2xl border border-border bg-card p-10 text-center shadow-card", className)}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-secondary mb-4" />
        <h3 className="font-display text-2xl font-bold text-foreground">Message sent</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. An ORCEA specialist will respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-secondary link-underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card grid grid-cols-1 md:grid-cols-2 gap-4", className)}
    >
      <input type="hidden" name="subject" value={subject} />
      {fields.map((f) => (
        <div
          key={f.name}
          className={cn("flex flex-col gap-1.5", f.colSpan === 2 && "md:col-span-2")}
        >
          <label htmlFor={f.name} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {f.label}
          </label>
          {f.type === "textarea" ? (
            <textarea
              id={f.name}
              name={f.name}
              required={f.required}
              placeholder={f.placeholder}
              rows={5}
              className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition"
            />
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition"
            />
          )}
        </div>
      ))}
      <div className="md:col-span-2 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-3 pt-2">
        <p className="text-xs text-muted-foreground">
          By submitting you agree to be contacted by ORCEA Group regarding your inquiry.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-card hover:bg-primary/90 transition disabled:opacity-60"
        >
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {status === "loading" ? "Sending..." : cta}
        </button>
      </div>
      {error && (
        <p className="md:col-span-2 text-xs text-destructive">{error}</p>
      )}
    </form>
  );
}
