import React, { useState } from 'react';
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ScrollReveal, handleOriginMove } from './ui/MotionPrimitives';

const WEB3FORMS_ACCESS_KEY = 'e6497e1f-677f-4a6f-bafe-a2cf044349d7';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const emailPromise = fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: formData.name,
          replyto: formData.email,
          subject: `[Portfolio] ${formData.subject}`,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      }).then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Email delivery failed');
        }
        return data;
      });

      const firestorePromise = addDoc(collection(db, 'messages'), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: serverTimestamp(),
      });

      const [emailResult, firestoreResult] = await Promise.allSettled([
        emailPromise,
        firestorePromise,
      ]);

      if (firestoreResult.status === 'rejected') {
        console.error('Firestore logging error:', firestoreResult.reason);
      }

      if (emailResult.status === 'rejected') {
        throw emailResult.reason;
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to send message';
      console.error('Contact form error:', error);
      alert(`Error: ${message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: 'asilzain02@gmail.com', href: 'mailto:asilzain02@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 7871247661', href: 'tel:+917871247661' },
    { icon: MapPin, label: 'Location', value: 'VIT Vellore', href: 'https://maps.google.com' },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/asilzain02' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/asil-zain-08z02/' },
  ];

  return (
    <section id="contact" className="relative bg-obsidian text-ink-dark py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 h-[500px] w-[760px] rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(9,9,11,0) 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <ScrollReveal>
          <div className="pb-14 border-b border-white/[0.08]">
            <span className="type-label text-accent-soft block mb-4">
              07 / Contact
            </span>
            <h2 className="type-section font-semibold uppercase text-ink-dark max-w-4xl">
              Have an idea?
              <span className="block text-white/45">
                Let&apos;s build something meaningful.
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                Open to software engineering roles, technical collaborations, and
                conversations around scalable systems and AI-powered products.
              </p>

              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="group py-4 flex items-center justify-between gap-4 hover:text-white transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={16} className="text-accent-soft" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        {label}
                      </span>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-ink-dark">
                      {value}
                      <ArrowUpRight size={14} className="text-white/40 group-hover:text-white transition-colors" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="toggle-squash inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-mono uppercase tracking-[0.1em] text-ink-dark hover:border-white/35 transition-colors"
                >
                  <Icon size={14} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form (Firebase Firestore preserved) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-panel border border-white/10 bg-surface p-6 sm:p-8 space-y-5"
            >
              {submitted && (
                <div className="flex items-center gap-2 rounded-editorial border border-accent-emerald/40 bg-accent-emerald/10 px-4 py-3 text-sm text-accent-emerald">
                  <Check size={16} />
                  <span>Message received. I&apos;ll get back to you soon.</span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="type-label text-ink-muted block mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full rounded-editorial border border-white/10 bg-obsidian px-4 py-3 text-sm text-ink-dark placeholder-white/30 focus:border-accent-soft focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="type-label text-ink-muted block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-editorial border border-white/10 bg-obsidian px-4 py-3 text-sm text-ink-dark placeholder-white/30 focus:border-accent-soft focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="type-label text-ink-muted block mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What are we building?"
                  className="w-full rounded-editorial border border-white/10 bg-obsidian px-4 py-3 text-sm text-ink-dark placeholder-white/30 focus:border-accent-soft focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="type-label text-ink-muted block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Share a quick overview of the role, product, or idea…"
                  className="w-full resize-none rounded-editorial border border-white/10 bg-obsidian px-4 py-3 text-sm text-ink-dark placeholder-white/30 focus:border-accent-soft focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                onMouseMove={handleOriginMove}
                className="origin-glow toggle-squash w-full inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-obsidian hover:bg-stone disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
