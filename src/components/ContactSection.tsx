import { FormEvent, useState } from 'react';
import { ArrowUp, Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { Language, PERSONAL_INFO, UI_COPY } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formCopy = UI_COPY.contactSection.form;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopicIdx(0);
    setMessage('');
    setSubmitted(false);
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 border-t-2 border-[#111318] dark:border-[#2E3444] bg-[#F1EFE8] dark:bg-[#12151D]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-mono-tabular text-sm font-bold text-[#1D4ED8] dark:text-[#FACC15] mb-2">
              {UI_COPY.contactSection.index} {UI_COPY.contactSection.title[lang]}
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111318] dark:text-[#F4F3EE]"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.contactSection.title[lang]}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-[62ch]">
              {UI_COPY.contactSection.subtitle[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Direct Info Pop Art Card */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#1D4ED8] text-white pop-shadow">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                    {UI_COPY.contactSection.directInfo.availability[lang]}
                  </p>
                  <h3 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/90">
                    {PERSONAL_INFO.roles[lang]}
                  </p>
                </div>

                <div className="p-4 rounded-xl border-2 border-[#111318] bg-white text-[#111318]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#475569] mb-1">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </div>
                  <p className="font-mono-tabular text-xs sm:text-sm font-bold break-all">
                    {PERSONAL_INFO.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-[#FACC15] text-[#111318] border border-[#111318] hover:bg-[#FDE047] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_COPY.contactSection.directInfo.copied[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{UI_COPY.contactSection.directInfo.copyEmail[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/25 flex flex-wrap items-center gap-5 text-sm font-bold">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FACC15] transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FACC15] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FACC15] transition-colors"
                >
                  <span>Behance</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Interactive Collaboration Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border-2 border-[#111318] dark:border-[#3A4154] bg-white dark:bg-[#171A23] pop-shadow">
              {submitted ? (
                <div className="h-full flex flex-col items-start justify-center py-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl border-2 border-[#111318] bg-[#FACC15] text-[#111318] flex items-center justify-center">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-[#111318] dark:text-[#F4F3EE]">
                    {formCopy.successTitle[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1] max-w-[46ch]">
                    {formCopy.successBody[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 px-5 py-2.5 text-sm font-bold rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] hover:bg-[#FACC15] hover:text-[#111318] transition-colors cursor-pointer"
                  >
                    {formCopy.sendAnother[lang]}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs sm:text-sm font-bold text-[#111318] dark:text-[#F4F3EE] mb-1.5"
                      >
                        {formCopy.nameLabel[lang]}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={formCopy.namePlaceholder[lang]}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#FACC15]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs sm:text-sm font-bold text-[#111318] dark:text-[#F4F3EE] mb-1.5"
                      >
                        {formCopy.emailLabel[lang]}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={formCopy.emailPlaceholder[lang]}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#FACC15]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs sm:text-sm font-bold text-[#111318] dark:text-[#F4F3EE] mb-1.5"
                    >
                      {formCopy.topicLabel[lang]}
                    </label>
                    <select
                      id="contact-topic"
                      value={topicIdx}
                      onChange={(e) => setTopicIdx(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#FACC15]"
                    >
                      {formCopy.topics[lang].map((item, idx) => (
                        <option key={item} value={idx}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs sm:text-sm font-bold text-[#111318] dark:text-[#F4F3EE] mb-1.5"
                    >
                      {formCopy.messageLabel[lang]}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={formCopy.messagePlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border-2 border-[#111318] dark:border-[#3A4154] bg-[#FAF8F2] dark:bg-[#0D0F14] text-[#111318] dark:text-[#F4F3EE] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#FACC15]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-[#111318] bg-[#FACC15] hover:bg-[#FDE047] border-2 border-[#111318] rounded-xl pop-shadow-sm pop-shadow-hover cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{formCopy.submit[lang]}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t-2 border-[#111318] dark:border-[#2E3444] bg-[#FAF8F2] dark:bg-[#0D0F14] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#475569] dark:text-[#A1A9B8]">
          <p>{UI_COPY.footer.copyright[lang]}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-bold text-[#111318] dark:text-[#F4F3EE] hover:text-[#1D4ED8] dark:hover:text-[#FACC15] transition-colors"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
