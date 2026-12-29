"use client";

import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Dancing_Script, Cinzel, Permanent_Marker } from "next/font/google";

const dancing = Dancing_Script({ weight: ["400", "500", "600"], subsets: ["latin"] });
const cinzel = Cinzel({ weight: ["400", "500", "600", "700"], subsets: ["latin"] });
const permanent = Permanent_Marker({ weight: "400", subsets: ["latin"] });

// Fixed particle coordinates avoid hydration changes caused by Math.random() during render.
const contactStars = Array.from({ length: 30 }, (_, i) => ({
  top: `${(i * 37 + 13) % 100}%`,
  left: `${(i * 53 + 7) % 100}%`,
  delay: `${i * 0.15}s`,
}));

export default function ContactLayout() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [attempted, setAttempted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [website, setWebsite] = useState("");
  const [resumeNotice, setResumeNotice] = useState(false);

  const errors = {
    name: fields.name.trim() ? "" : "Please enter your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) ? "" : "Please enter a valid email address.",
    message: fields.message.trim() ? "" : "Please enter your message.",
  };
  const draft = `From: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`;

  const updateField = (name, value) => {
    setFields((previous) => ({ ...previous, [name]: value }));
    setFeedback("");
    setSent(false);
    setCopied(false);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setAttempted(true);
    setCopied(false);
    setSent(false);
    if (Object.values(errors).some(Boolean)) {
      setFeedback("Please correct the highlighted fields.");
      return;
    }

    setSending(true);
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          message: fields.message.trim(),
          website,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      setSent(true);
      setFeedback("Message submitted successfully! Thanks for reaching out.");
      setFields({ name: "", email: "", message: "" });
      setWebsite("");
      setAttempted(false);
    } catch (error) {
      setFeedback(error.message || "Your message could not be sent. Please try again or use direct email.");
    } finally {
      setSending(false);
    }
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setFeedback("Message copied. It has not been sent.");
    } catch {
      setFeedback("Copy was blocked by your browser. Please select and copy the message from the form.");
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative isolate flex min-h-screen w-full flex-col justify-center overflow-hidden bg-gradient-to-b from-[#020202] via-[#05060a] to-[#0a0a0a] px-5 pt-10 pb-28 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >
      {/* Preserve the original cyan/purple nebula without allowing it to block clicks. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-10 -left-10 h-[50vw] w-[50vw] bg-purple-600/20 blur-[120px] motion-safe:animate-pulse sm:h-[40vw] sm:w-[40vw]" />
        <div className="absolute top-20 right-0 h-[45vw] w-[45vw] bg-cyan-400/20 blur-[120px] motion-safe:animate-pulse sm:h-[35vw] sm:w-[35vw]" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-15" />
        {contactStars.map((star, i) => (
          <div
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-white/30 blur-[1px] sm:h-[4px] sm:w-[4px]"
            style={{ top: star.top, left: star.left, animation: `contactTwinkle 3s ease-in-out ${star.delay} infinite` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
        {/* Left: original heading and social treatments. */}
        <div className="flex min-w-0 flex-col items-start gap-5 sm:gap-6">
          <h2 className={`${dancing.className} text-[clamp(2.7rem,11vw,4.3rem)] font-semibold leading-tight tracking-wide text-white drop-shadow-xl`}>
            Nice to{" "}
            <span className="bg-gradient-to-br from-cyan-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.65)]">
              meet —
            </span>
          </h2>
          <p className={`${cinzel.className} max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base lg:text-lg`}>
            Interested in collaborating, discussing an engineering opportunity, or exploring a project? Feel free to reach out.
          </p>
          <p className={`${cinzel.className} text-sm leading-relaxed text-gray-300 sm:text-base lg:text-lg`}>
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-br from-cyan-400 to-purple-500 bg-clip-text font-semibold text-transparent">meaningful.</span>
          </p>
          <div className="mt-1 flex items-center gap-4 sm:gap-6" aria-label="Social links">
            <a
              aria-label="LinkedIn profile (opens in a new tab)"
              href="https://www.linkedin.com/in/karan-kumar-9b84a8345/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 p-3 text-white transition-all duration-300 hover:scale-110 hover:bg-blue-600 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
            ><FaLinkedin size={24} aria-hidden="true" /></a>
            <a
              aria-label="GitHub profile (opens in a new tab)"
              href="https://github.com/karansprojects227"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/10 p-3 text-white transition-all duration-300 hover:scale-110 hover:bg-gray-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
            ><FaGithub size={24} aria-hidden="true" /></a>
            <a
              aria-label="Email karansprojects227@gmail.com"
              href="mailto:karansprojects227@gmail.com"
              className="rounded-full bg-white/10 p-3 text-white transition-all duration-300 hover:scale-110 hover:bg-red-600 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 motion-reduce:transform-none"
            ><FaEnvelope size={24} aria-hidden="true" /></a>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setResumeNotice(true)}
              className="hover-playwrite inline-block text-base text-gray-300 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:text-lg"
            >View My Resume</button>
            {resumeNotice && (
              <p role="status" className="mt-2 text-sm text-gray-300">
                Resume coming soon. I&apos;ll add it here once it&apos;s ready.
              </p>
            )}
          </div>
          <p className="mt-3 hidden text-sm tracking-wide text-gray-500 md:block">
            © {new Date().getFullYear()} Karan Kumar — All Rights Reserved.
          </p>
        </div>

        {/* Right: validated form with server-side email delivery. */}
        <form
          onSubmit={onSubmit}
          noValidate
          className="relative flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_0_40px_rgba(255,255,255,0.08)] backdrop-blur-xl sm:gap-5 sm:p-7 lg:p-8"
        >
          <h3 className={`${dancing.className} mb-1 text-3xl font-semibold`}>
            <span className="bg-gradient-to-br from-cyan-400 to-purple-500 bg-clip-text text-transparent">Connect</span>
          </h3>
          {/* Hidden honeypot: ordinary visitors never interact with this field. */}
          <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website (leave blank)</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1}
              autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </div>
          <div>
            <label htmlFor="contact-name" className="sr-only">Your Name</label>
            <input
              id="contact-name" name="name" type="text" autoComplete="name" required maxLength={120}
              value={fields.name} onChange={(event) => updateField("name", event.target.value)}
              placeholder="Your Name" aria-invalid={attempted && !!errors.name} aria-describedby={attempted && errors.name ? "contact-name-error" : undefined}
              className={`${dancing.className} w-full rounded-lg border border-white/30 bg-white/20 p-4 text-base text-white outline-none placeholder:text-white/50 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40`}
            />
            {attempted && errors.name && <p id="contact-name-error" className="mt-1 text-xs text-rose-200">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">Your Email</label>
            <input
              id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}
              value={fields.email} onChange={(event) => updateField("email", event.target.value)}
              placeholder="Your Email" aria-invalid={attempted && !!errors.email} aria-describedby={attempted && errors.email ? "contact-email-error" : undefined}
              className={`${dancing.className} w-full rounded-lg border border-white/30 bg-white/20 p-4 text-base text-white outline-none placeholder:text-white/50 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40`}
            />
            {attempted && errors.email && <p id="contact-email-error" className="mt-1 text-xs text-rose-200">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">Your Message</label>
            <textarea
              id="contact-message" name="message" required rows={4} maxLength={5000}
              value={fields.message} onChange={(event) => updateField("message", event.target.value)}
              placeholder="Your Message" aria-invalid={attempted && !!errors.message} aria-describedby={attempted && errors.message ? "contact-message-error" : undefined}
              className={`${dancing.className} w-full resize-y rounded-lg border border-white/30 bg-white/20 p-4 text-base text-white outline-none placeholder:text-white/50 focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40`}
            />
            {attempted && errors.message && <p id="contact-message-error" className="mt-1 text-xs text-rose-200">{errors.message}</p>}
          </div>
          <button
            type="submit" disabled={sending} aria-busy={sending}
            className={`${permanent.className} min-h-12 rounded-lg border border-white/30 bg-white/20 px-6 py-3 text-base tracking-wide text-white transition-all hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:text-xl`}
          >{sending ? "Sending..." : "Send Message"}</button>
          {feedback && (
            <div role={sent ? "status" : "alert"} aria-live={sent ? "polite" : "assertive"} className="space-y-3 rounded-lg border border-cyan-300/30 bg-black/25 p-3 text-sm leading-relaxed text-gray-100">
              <p>{feedback}</p>
              {!sent && attempted && !Object.values(errors).some(Boolean) && (
                <button
                  type="button" onClick={copyDraft}
                  className="rounded-lg border border-cyan-400/60 px-4 py-2 font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >{copied ? "Copied" : "Copy Message"}</button>
              )}
            </div>
          )}
        </form>
      </div>
      <p className="relative z-10 mx-auto mt-8 w-full text-center text-xs tracking-wide text-gray-500 md:hidden">
        © {new Date().getFullYear()} Karan Kumar — All Rights Reserved.
      </p>
      <style>{`
        @keyframes contactTwinkle { 0%, 100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { #contact [style*="animation"] { animation: none !important; } }
      `}</style>
    </section>
  );
}
