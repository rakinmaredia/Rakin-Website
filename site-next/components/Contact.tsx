"use client";

import { FormEvent, useRef, useState, useEffect } from "react";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const timestampRef = useRef<number>(Date.now());
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Set initial timestamp when component mounts
    timestampRef.current = Date.now();
  }, []);

  // Formspree endpoint
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/myzlgyvj";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Add timestamp
    formData.append("_timestamp", Date.now().toString());

    // Check honeypot
    const honeypot = formData.get("_gotcha");
    if (honeypot) {
      return; // Bot detected, silently fail
    }

    // Check submission speed (too fast = likely bot)
    if (Date.now() - timestampRef.current < 2000) {
      setStatus({
        type: "error",
        message: "Please wait a moment before submitting.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        form.reset();
        // Reset timestamp
        timestampRef.current = Date.now();
      } else {
        const data = await response.json();
        if (data.errors) {
          setStatus({
            type: "error",
            message: "Please check your inputs and try again.",
          });
        } else {
          setStatus({
            type: "error",
            message:
              "Error sending message. Please try again or email me directly.",
          });
        }
      }
    } catch (error) {
      setStatus({
        type: "error",
        message:
          "Network error. Please check your connection and try again, or email me directly at rakinmaredia@gmail.com",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16">
      <div className="container mx-auto px-5 max-w-6xl">
        <h2 className="text-3xl font-semibold mb-4 text-center">Get in Touch</h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          I&apos;m open to discussing internship opportunities, collaborative projects, or connecting about data engineering and machine learning. Feel free to reach out.
        </p>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto space-y-5"
        >
          {status.type && (
            <div
              className={`p-3 rounded text-center text-sm ${
                status.type === "success"
                  ? "bg-accent/10 border border-accent text-accent"
                  : "bg-red-500/10 border border-red-500 text-red-400"
              }`}
            >
              {status.message}
            </div>
          )}
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-semibold">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-4 bg-surface border-2 border-border rounded-lg text-text focus:outline-none focus:ring-0 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-light)] transition-all duration-300 focus:-translate-y-0.5"
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-4 bg-surface border-2 border-border rounded-lg text-text focus:outline-none focus:ring-0 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-light)] transition-all duration-300 focus:-translate-y-0.5"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block mb-2 text-sm font-semibold"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full px-4 py-4 bg-surface border-2 border-border rounded-lg text-text focus:outline-none focus:ring-0 focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-light)] resize-y min-h-[120px] transition-all duration-300 focus:-translate-y-0.5"
            />
          </div>
          {/* Honeypot */}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            className="absolute left-[-9999px] opacity-0"
            aria-hidden="true"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-accent to-accent-hover text-background px-8 py-4 rounded-lg font-semibold hover:shadow-glow-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 hover:-translate-y-1 disabled:hover:translate-y-0"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
        <div className="flex gap-6 justify-center flex-wrap mt-8">
          <a
            href="mailto:rakinmaredia@gmail.com"
            className="text-base text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/rakin-maredia-71a520289"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded inline-flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            LinkedIn
          </a>
          <a
            href="https://github.com/rakinmaredia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-accent hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded inline-flex items-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S17.73 2.1 15 2.1a5.07 5.07 0 0 0-4.91 1.67A5.44 5.44 0 0 0 8 4.77c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 15 18.13V22"></path>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

