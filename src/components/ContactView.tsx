import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('General feedback');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 animate-fade-rise">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Contact us
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Have a question about a grading formula, spotted a calculation edge case, or want to suggest an improvement? Send us a note below.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 md:col-span-8">
          {submitted ? (
            <div className="py-6">
              <div className="flex items-center gap-2.5 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="text-lg font-semibold">Message received (local confirmation)</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Thank you, {name.trim()}. Because GradeLedger runs strictly in your browser with no backend server, this demonstration form does not transmit messages over the internet. Please use the contact email listed beside this form if you are deploying a live site.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
              >
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                >
                  <option value="General feedback">General feedback</option>
                  <option value="Calculation question">Calculation question</option>
                  <option value="Feature suggestion">Feature suggestion</option>
                  <option value="Privacy inquiry">Privacy inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your question or feedback..."
                  required
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  Send Message
                </button>
              </div>
              <p className="text-xs text-slate-500">
                This form validates and displays confirmation purely in your browser. No data is transmitted to a server.
              </p>
            </form>
          )}
        </div>

        <aside className="space-y-6 md:col-span-4">
          <div className="border-t border-slate-200 pt-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Mail className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h2>Email</h2>
            </div>
            <p className="mt-2 font-mono text-sm text-slate-700 break-all">
              contact@gradeledger.example
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Placeholder address. Replace with your real monitored support email before publishing publicly.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-5">
            <h2 className="text-sm font-semibold text-slate-900">Typical response time</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              For general inquiries and calculation questions, allow 1–2 business days for a reply.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
