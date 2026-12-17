"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";
import { SectionLabel } from "../ui/SectionHeading";
import RotatingBadge from "../ui/RotatingBadge";
import RollText from "../ui/RollText";
import Reveal from "../ui/Reveal";
import Magnetic from "../ui/Magnetic";
import { LinkedInIcon } from "../ui/Icons";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  textarea?: boolean;
}) {
  const cls =
    "peer w-full rounded-xl border bg-[#101010] px-4 pb-3 pt-7 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-300 focus:border-accent focus:shadow-[0_0_0_4px_rgba(0,252,196,.1)] " +
    (error ? "border-red-400/70" : "border-line hover:border-white/20");
  const describedBy = error ? `${id}-err` : undefined;
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={5} placeholder=" " className={`${cls} resize-none`} aria-invalid={!!error} aria-describedby={describedBy} />
      ) : (
        <input id={id} name={id} type={type} autoComplete={autoComplete} placeholder=" " className={cls} aria-invalid={!!error} aria-describedby={describedBy} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2.5 text-xs text-muted transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[15px] peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            role="alert"
            className="mt-2 text-sm text-red-300"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
  action,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  action?: React.ReactNode;
}) {
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#1a1a1a] text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-bg">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</span>
        <span className="mt-0.5 block truncate text-[15px] font-medium transition-colors duration-300 group-hover:text-accent sm:text-base">{value}</span>
      </span>
    </>
  );
  return (
    <li className="flex items-center justify-between gap-4 py-5">
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group flex min-w-0 items-center gap-4"
        >
          {body}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      ) : (
        <span className="group flex min-w-0 items-center gap-4">{body}</span>
      )}
      {action}
    </li>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: headRef, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-7%", "5%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["9%", "-4%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const topic = String(f.get("subject") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const next: Errors = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a short message (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = encodeURIComponent(topic || `Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-accent/[0.07] blur-[120px]" />
      <div className="container-page relative">
        <SectionLabel index="06">Contact</SectionLabel>

        <div ref={headRef} className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            className="text-[clamp(3.2rem,10.5vw,9.6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[
              { t: "Let's work", x: x1, outline: false },
              { t: "together.", x: x2, outline: true },
            ].map((l, i) => (
              <motion.span key={l.t} className="block" style={{ x: l.x }}>
                <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <motion.span
                    className={`block ${l.outline ? "text-outline font-medium" : ""}`}
                    data-text={l.outline ? l.t : undefined}
                    variants={{
                      hidden: { y: "112%" },
                      show: { y: "0%", transition: { duration: 1.1, delay: i * 0.12, ease: EASE_OUT } },
                    }}
                  >
                    {l.t}
                  </motion.span>
                </span>
              </motion.span>
            ))}
          </motion.h2>
          <Reveal delay={0.3} className="self-start lg:self-end">
            <RotatingBadge text="Let's talk • Send a message • " href={`mailto:${site.email}`} label={`Email ${site.firstName}`} size={156} />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-muted">
                I&apos;m open to internships and entry-level roles in software engineering, web development and UI/UX. Send a message and I&apos;ll get back to you.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                <ContactRow
                  icon={<Mail size={18} aria-hidden />}
                  label="Email"
                  value={site.email}
                  href={`mailto:${site.email}`}
                  action={
                    <button
                      type="button"
                      onClick={copy}
                      aria-label="Copy email address"
                      className="grid h-10 min-w-10 shrink-0 place-items-center rounded-full border border-line px-3 text-sm transition-colors hover:border-accent"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span key="ok" className="flex items-center gap-1.5 text-accent" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <Check size={15} aria-hidden /> Copied
                          </motion.span>
                        ) : (
                          <motion.span key="copy" className="flex items-center gap-1.5 text-muted" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                            <Copy size={15} aria-hidden /> Copy
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  }
                />
                {site.phone && (
                  <ContactRow icon={<Phone size={18} aria-hidden />} label="Phone" value={site.phone} href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} />
                )}
                <ContactRow icon={<MapPin size={18} aria-hidden />} label="Location" value={site.location} />
                {site.links.linkedin && (
                  <ContactRow
                    icon={<LinkedInIcon className="h-[18px] w-[18px]" />}
                    label="LinkedIn"
                    value={site.links.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
                    href={site.links.linkedin}
                    external
                  />
                )}
              </ul>
            </Reveal>
            <p className="mt-6 text-sm text-muted">References available on request.</p>
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-9" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name" autoComplete="name" error={errors.name} />
                <Field id="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
              </div>
              <Field id="subject" label="Subject (optional)" />
              <Field id="message" label="Your message" textarea error={errors.message} />
              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <Magnetic>
                  <button type="submit" className="btn-solid group w-full sm:w-auto">
                    <RollText>Send message</RollText>
                    <Send size={16} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                  </button>
                </Magnetic>
                <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
                  or email me directly
                  <ArrowUpRight size={15} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </div>
              <p className="text-sm text-muted" role="status" aria-live="polite">
                {sent
                  ? "Your email app should now open with the message ready to send. If it didn't, use the email address on this page."
                  : "This opens your email app with the message pre-filled. Nothing is stored on this site."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
