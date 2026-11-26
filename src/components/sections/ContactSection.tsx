import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { StaticCodeTile } from '@/components/ui/StaticCodeTile';
import { TypewriterWords } from '@/components/ui/TypewriterWords';
import { TechIcon } from '@/components/icons/TechIcon';

const CONTACT_TYPED_PHRASES = [
  'fast & automated.',
  'clean & scalable.',
  'smart & reliable.',
  'built to ship.',
  'that saves hours.',
];

interface ContactSectionProps {
  show3D: boolean;
  onCopyEmail: () => void;
  copied: boolean;
  reducedMotion: boolean;
}

export function ContactSection({
  show3D,
  onCopyEmail,
  copied,
  reducedMotion,
}: ContactSectionProps) {
  const [showQuickForm, setShowQuickForm] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleQuickSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    toast.success(`Note prepared for ${PROFILE.name} (placeholder demo form).`);
    setName('');
    setMessage('');
    setShowQuickForm(false);
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[var(--hairline)] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0088ff] dark:text-[#42e4ff]">
            Contact
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
            <span className="block">Let’s build something</span>
            <span className="block min-h-[1.15em]">
              <TypewriterWords
                words={CONTACT_TYPED_PHRASES}
                reducedMotion={reducedMotion}
                className="aero-gradient-text"
              />
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Open to internships, full-stack web roles, AI engineering, and automation builds. Click to copy my email or drop a quick note.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="aero"
              reducedMotion={reducedMotion}
              onClick={onCopyEmail}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied to Clipboard' : PROFILE.email}</span>
            </MagneticButton>

            <MagneticButton
              variant="glass"
              reducedMotion={reducedMotion}
              aria-expanded={showQuickForm}
              onClick={() => setShowQuickForm((prev) => !prev)}
            >
              <Mail className="h-4 w-4 text-[#00a8ff] dark:text-[#34e0ff]" />
              <span>{showQuickForm ? 'Close Note' : 'Quick Note'}</span>
            </MagneticButton>
          </div>

          <AnimatePresence>
            {showQuickForm && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                onSubmit={handleQuickSend}
                className="overflow-hidden"
              >
                <div className="aero-glass mt-6 grid max-w-xl grid-cols-1 gap-3 rounded-3xl p-5">
                  <label className="sr-only" htmlFor="contact-name">
                    Your name or company
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-elevated-strong)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-hover)] focus:outline-none"
                  />
                  <label className="sr-only" htmlFor="contact-message">
                    Your message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, project idea, or workflow you want automated..."
                    className="resize-none rounded-xl border border-[var(--border-glass)] bg-[var(--bg-elevated-strong)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-hover)] focus:outline-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Placeholder form · wire to Resend / Formspree
                    </span>
                    <button
                      type="submit"
                      className="aero-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send</span>
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="aero-glass aero-interactive group inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                <TechIcon id={s.id} className="h-3.5 w-3.5" />
                <span>{s.label}</span>
                <span className="font-mono text-[11px] font-normal text-[var(--text-muted)]">
                  {s.handle}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#00a8ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#34e0ff]" />
              </a>
            ))}
          </div>
        </div>

        {/* Enlarged 2D Frutiger Aero Code Tile Fallback when 3D & Motion is turned off */}
        {!show3D && (
          <div className="lg:col-span-6">
            <StaticCodeTile variant="contact" />
          </div>
        )}
      </div>
    </section>
  );
}
