import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { GithubIcon as Github } from '../components/GithubIcon';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';

// With the three EmailJS values set, the message is sent from the page itself.
// Without them, the form falls back to opening the visitor's email app.
const EMAILJS = {
  service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const EMAILJS_ENABLED = false;

const CAN_SEND =
  EMAILJS_ENABLED && Object.values(EMAILJS).every(Boolean);

export const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    const subject = formData.subject || `Portfolio inquiry from ${formData.name}`;

    if (!CAN_SEND) {
      const body = `${formData.message}\n\n${formData.name}\n${formData.email}`;
      window.location.href = `mailto:tahashaikh669@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    // Hidden checkbox that only bots tick.
    if (e.currentTarget.elements.botcheck.checked) return;

    setStatus('sending');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...EMAILJS,
          // "title" and "time" are used by the EmailJS "Contact Us" template.
          template_params: { ...formData, subject, title: subject, time: new Date().toLocaleString() },
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(await response.text());
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('sent');
    } catch {
      setStatus('error'); // the typed message stays in the form
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50/70 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionTitle
          title="Say hello"
          subtitle="If you have an app in mind or a role to fill, email me or use the form."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex items-center justify-between group hover:border-slate-300 hover:shadow-md transition-[border-color,box-shadow] duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</span>
                  <a href="mailto:tahashaikh669@gmail.com" className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    tahashaikh669@gmail.com
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy('tahashaikh669@gmail.com', 'email')}
                className="p-2.5 rounded-xl bg-slate-50 text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex items-center justify-between group hover:border-slate-300 hover:shadow-md transition-[border-color,box-shadow] duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Phone / WhatsApp</span>
                  <a href="tel:+923223329946" className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    +92 322 3329946
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy('+923223329946', 'phone')}
                className="p-2.5 rounded-xl bg-slate-50 text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                title="Copy Phone"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* GitHub Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs flex items-center justify-between group hover:border-slate-300 hover:shadow-md transition-[border-color,box-shadow] duration-200"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-slate-100 text-slate-800 border border-slate-200">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">GitHub Profile</span>
                  <a
                    href="https://github.com/tahaaleeshaikh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors"
                  >
                    github.com/tahaaleeshaikh
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Location & Status Card */}
            <div className="bg-white/80 p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Location & Availability</span>
                <span className="text-sm font-semibold text-slate-800">Karachi, Pakistan • Remote & On-site</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-sm"
          >
            {status === 'sent' || status === 'mailto' ? (
              <div role="status" className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">{status === 'sent' ? 'Message sent' : 'Almost done'}</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  {status === 'sent'
                    ? "Thanks for writing. I'll reply to the email address you gave."
                    : 'Your email app should open with the message ready. Press send there to deliver it. If nothing opened, email tahashaikh669@gmail.com directly.'}
                </p>
                <Button variant="outline" onClick={() => setStatus('idle')}>
                  Write another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Write to me</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-slate-400 font-normal"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-slate-400 font-normal"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Mobile App Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-slate-400 font-normal"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell me about your project details or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-slate-400 resize-none font-normal"
                  ></textarea>
                </div>

                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                {status === 'error' && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    That didn't send. Please try again, or email tahashaikh669@gmail.com directly.
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === 'sending'}
                  variant="primary"
                  size="lg"
                  icon={Send}
                  className="w-full sm:w-auto"
                >
                  {status === 'sending' ? 'Sending…' : CAN_SEND ? 'Send message' : 'Send via Email'}
                </Button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
