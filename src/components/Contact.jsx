import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, Send, CheckCircle, MessageCircle, Link2, MapPin, Clock, ArrowUpRight, AlertCircle,
} from 'lucide-react'

// Contact details. Edit here to update the whole section.
const contactInfo = {
  email: 'Daniyalrasheed5@gmail.com',
  whatsapp: '923232621608',
  whatsappDisplay: '+92 323 2621608',
  whatsappUae: '9971 55 587 0325',
  whatsappUaeDisplay: '+971 55 587 0325',
  linkedin: 'https://www.linkedin.com/in/daniyal-rasheed-2a99a7a2/',
  location: 'Karachi, Pakistan · Working globally',
}

const channels = [
  { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}`, color: 'from-indigo-500 to-violet-500' },
  { icon: MessageCircle, label: 'WhatsApp · Pakistan', value: contactInfo.whatsappDisplay, href: `https://wa.me/${contactInfo.whatsapp}`, color: 'from-emerald-500 to-teal-500', external: true },
  { icon: MessageCircle, label: 'WhatsApp · UAE', value: contactInfo.whatsappUaeDisplay, href: `https://wa.me/${contactInfo.whatsappUae}`, color: 'from-teal-500 to-cyan-500', external: true },
  { icon: Link2, label: 'LinkedIn', value: 'Daniyal Rasheed', href: contactInfo.linkedin, color: 'from-sky-500 to-cyan-500', external: true },
]

const steps = [
  { n: '01', title: 'Send your idea', desc: 'A few lines about the goal, users and timeline are enough.' },
  { n: '02', title: 'Get a plan and quote', desc: 'Within 24 hours: scope, timeline and a clear price.' },
  { n: '03', title: 'Build with live previews', desc: 'Regular updates, a live link from day one and support after launch.' },
]

const projectTypes = [
  'AI Voice Receptionist', 'Workflow Automation', 'Web App / SaaS', 'Booking System',
  'Restaurant or Business Website', 'Landing Page', 'AI Integration', 'Other',
]
const budgets = ['Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000+', 'Not sure yet']

const emptyForm = {
  name: '', email: '', projectType: 'AI Voice Receptionist', budget: 'Not sure yet', message: '', _gotcha: '',
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)
  const [sentName, setSentName] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  // Update one field when the user types
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Send the form to Formspree. Data is delivered to your email.
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const res = await fetch('https://formspree.io/f/xwlooopr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `New portfolio inquiry from ${form.name} · ${form.projectType}`,
        }),
      })
      if (res.ok) {
        setSentName(form.name)
        setSent(true)
        setForm(emptyForm)
      } else {
        setError('Something went wrong while sending. Please try again or message me on WhatsApp.')
      }
    } catch {
      setError('Network error. Please check your connection and try again, or message me on WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition'
  const pillClass = (active) =>
    `px-4 py-2 rounded-full text-sm font-medium border transition ${
      active ? 'bg-stone-900 text-white border-stone-900 shadow-sm' : 'bg-white border-stone-200 text-stone-700 hover:border-indigo-300'
    }`

  return (
    <section id="contact" className="relative py-24 px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12">

        {/* Left: contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">Contact</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-stone-900">Let's build something great</h2>
          <p className="mt-4 text-stone-600 leading-relaxed">
            Tell me about your idea. I usually reply within 24 hours with a plan and a quote.
          </p>

          <span className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-semibold text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new projects
          </span>

          <div className="mt-8 space-y-3">
            {channels.map((c) => {
              const Icon = c.icon
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition"
                >
                  <span className={`w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shadow-md`}>
                    <Icon className="text-white" size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-stone-500">{c.label}</span>
                    <span className="block font-semibold text-stone-800 truncate">{c.value}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-stone-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </a>
              )
            })}

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-100 shadow-sm">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-md">
                <MapPin className="text-white" size={20} />
              </span>
              <span>
                <span className="block text-xs text-stone-500">Location</span>
                <span className="block font-semibold text-stone-800">{contactInfo.location}</span>
              </span>
            </div>
          </div>

          {/* What happens next */}
          <div className="mt-8 p-5 rounded-2xl bg-stone-900 text-white">
            <p className="text-xs font-semibold text-indigo-300 uppercase tracking-widest">What happens next</p>
            <ol className="mt-4 space-y-4">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="text-sm font-extrabold text-indigo-300">{s.n}</span>
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    <span className="block text-sm text-stone-400">{s.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        {/* Right: contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 rounded-[2rem] p-[1px] bg-gradient-to-br from-indigo-200 via-white to-pink-200 shadow-xl shadow-indigo-500/10"
        >
          <div className="h-full bg-white rounded-[calc(2rem-1px)] p-7 md:p-9">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle className="mx-auto text-emerald-500" size={56} />
                <h3 className="mt-5 text-2xl font-bold text-stone-900">
                  Thank you{sentName ? `, ${sentName}` : ''}!
                </h3>
                <p className="mt-2 text-stone-600">
                  Your message has been received. I will get back to you within 24 hours with a plan and a quote.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => setSent(false)}
                    className="px-6 py-2.5 rounded-full bg-stone-900 text-white font-semibold hover:bg-stone-800 transition"
                  >
                    Send another message
                  </button>
                  <a
                    href={`https://wa.me/${contactInfo.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-2.5 rounded-full border border-stone-200 font-semibold text-stone-800 hover:border-emerald-300 transition"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">Name *</label>
                    <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">Email *</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>

                {/* Honeypot field for spam bots. Stays hidden for real visitors. */}
                <input
                  type="text"
                  name="_gotcha"
                  value={form._gotcha}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">What do you need? *</label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setForm({ ...form, projectType: t })}
                        aria-pressed={form.projectType === t}
                        className={pillClass(form.projectType === t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Budget <span className="font-normal text-stone-400">(optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setForm({ ...form, budget: b })}
                        aria-pressed={form.budget === b}
                        className={pillClass(form.budget === b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-stone-700">Project details *</label>
                    <span className="text-xs text-stone-400">{form.message.length}/2000</span>
                  </div>
                  <textarea
                    required
                    rows={5}
                    maxLength={2000}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What are you building, who is it for, and when do you need it? Links to examples are welcome."
                    className={inputClass}
                  />
                </div>

                {error && (
                  <div role="alert" className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-100 text-sm text-rose-700">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <span>
                      {error}{' '}
                      <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noreferrer" className="font-semibold underline">
                        Open WhatsApp
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5 transition disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <Send size={18} /> {sending ? 'Sending...' : 'Send Message'}
                </button>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} /> Replies within 24 hours
                  </span>
                  <span>
                    Prefer chat?{' '}
                    <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noreferrer" className="font-semibold text-indigo-600 hover:text-indigo-800">
                      WhatsApp me
                    </a>
                  </span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}