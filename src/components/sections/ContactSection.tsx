import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

export function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.identity.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-screen flex-col justify-between px-5 pt-24 pb-14 sm:px-10 lg:px-16 xl:px-24"
    >
      <div className="mx-auto my-auto w-full max-w-[1520px]">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#ff9f43]" aria-hidden="true" />
          <h2
            id="contact-heading"
            className="font-mono text-sm tracking-[0.26em] text-[#ff9f43] uppercase sm:text-base"
          >
            Scene 07 — Final Sequence
          </h2>
        </div>
        <h3 className="mt-2 font-display text-5xl tracking-wider text-[#eef4f6] sm:text-6xl lg:text-[5rem]">
          LET&apos;S CONNECT
        </h3>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="cinema-glass flex flex-col justify-between rounded-3xl p-7 lg:col-span-5 sm:p-9">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-[#c6d6dc] sm:text-lg">
                Open to entry-level Software Developer, Frontend, and Python Full Stack roles. Reach out directly via email, phone, or social links.
              </p>

              <div className="space-y-4 text-base sm:text-lg">
                <a
                  href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                  className="flex items-center gap-3.5 text-[#eef4f6] transition hover:text-[#ffb36b]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ff9f43]/35 bg-[#ff9f43]/10 text-[#ff9f43]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{PORTFOLIO_DATA.identity.email}</span>
                </a>

                <a
                  href={`tel:${PORTFOLIO_DATA.identity.phone}`}
                  className="flex items-center gap-3.5 text-[#eef4f6] transition hover:text-[#ffb36b]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2dd4bf]/35 bg-[#2dd4bf]/10 text-[#2dd4bf]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{PORTFOLIO_DATA.identity.phone}</span>
                </a>

                <div className="flex items-center gap-3.5 text-[#c6d6dc]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#98b1bc]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{PORTFOLIO_DATA.identity.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={PORTFOLIO_DATA.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium tracking-wider text-[#eef4f6] uppercase transition hover:border-[#ff9f43] hover:text-[#ffb36b] sm:text-sm"
              >
                <Linkedin className="h-4 w-4 text-[#ff9f43]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_DATA.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium tracking-wider text-[#eef4f6] uppercase transition hover:border-[#2dd4bf] hover:text-[#5eead4] sm:text-sm"
              >
                <Github className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PORTFOLIO_DATA.identity.resumePdf}
                download={PORTFOLIO_DATA.identity.resumeFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#ff9f43]/40 bg-[#ff9f43]/15 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#ffb36b] uppercase transition hover:bg-[#ff9f43] hover:text-[#020b0f] sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Mailto Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="cinema-glass rounded-3xl p-7 lg:col-span-7 sm:p-9"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-sm tracking-wider text-[#98b1bc] uppercase"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Collaborator"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#020b0f]/85 px-4 py-3.5 text-base text-[#eef4f6] placeholder:text-[#98b1bc]/45 focus:border-[#ff9f43] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-sm tracking-wider text-[#98b1bc] uppercase"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#020b0f]/85 px-4 py-3.5 text-base text-[#eef4f6] placeholder:text-[#98b1bc]/45 focus:border-[#ff9f43] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block font-mono text-sm tracking-wider text-[#98b1bc] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or project..."
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#020b0f]/85 px-4 py-3.5 text-base text-[#eef4f6] placeholder:text-[#98b1bc]/45 focus:border-[#ff9f43] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff9f43] to-[#ffb36b] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#020b0f] uppercase shadow-[0_0_24px_rgba(255,159,67,0.35)] transition hover:brightness-110"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send via Email Client</span>
              </button>

              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-sm text-[#5eead4]" role="status">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Opening email draft to {PORTFOLIO_DATA.identity.email}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* End-credits style footer */}
      <footer className="mx-auto mt-16 w-full max-w-[1520px] border-t border-white/10 pt-8 pb-6 text-center">
        <p className="font-serif text-xl italic tracking-wide text-[#ffb36b] sm:text-2xl">
          Thank you for watching.
        </p>
        <p className="mt-2 font-mono text-xs tracking-[0.26em] text-[#98b1bc] uppercase sm:text-sm">
          P B BALAJI · {PORTFOLIO_DATA.identity.location} · 2026
        </p>
      </footer>
    </section>
  );
}
