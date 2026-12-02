import { Mail, MessageCircle, Link2, Code2, ArrowUp, MapPin, Clock } from 'lucide-react'

// Footer content. Edit links and text here.
const brand = {
  tagline:
    'Full-stack developer and AI builder. AI voice receptionists, workflow automation and modern web apps for businesses worldwide.',
}

const explore = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  'AI Voice Receptionists',
  'Workflow Automation',
  'Full-Stack Platforms',
  'Booking Systems',
  'Restaurant Websites',
  'Landing Pages',
]

const socials = [
  { icon: Mail, label: 'Email', href: 'mailto:Daniyalrasheed5@gmail.com' },
  { icon: MessageCircle, label: 'WhatsApp · Pakistan', href: 'https://wa.me/923232621608', external: true },
  { icon: MessageCircle, label: 'WhatsApp · UAE', href: 'https://wa.me/971555870325', external: true },
  { icon: Link2, label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniyal-rasheed-2a99a7a2/', external: true },
  { icon: Code2, label: 'GitHub', href: 'https://github.com/Daniyal-Dynihmind', external: true },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-12 bg-stone-950 text-stone-300 overflow-hidden">
      {/* Soft glow at the top */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full bg-indigo-500/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="font-extrabold text-2xl text-white">
              Daniyal<span className="text-indigo-400">.dev</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">{brand.tagline}</p>

            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? '_blank' : undefined}
                    rel={s.external ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-indigo-500 hover:border-indigo-400 hover:text-white hover:-translate-y-0.5 transition"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>

            <span className="mt-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-xs font-semibold text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for new projects
            </span>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-white uppercase tracking-widest">Explore</p>
            <ul className="mt-4 space-y-3 text-sm">
              {explore.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-stone-400 hover:text-white transition">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-white uppercase tracking-widest">Services</p>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-stone-400 hover:text-white transition">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white uppercase tracking-widest">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-indigo-400" />
                <a href="mailto:Daniyalrasheed5@gmail.com" className="hover:text-white transition break-all">Daniyalrasheed5@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
  <MessageCircle size={16} className="mt-0.5 text-indigo-400" />
  <a href="https://wa.me/923232621608" target="_blank" rel="noreferrer" className="hover:text-white transition">
    +92 323 2621608 <span className="text-stone-500">· Pakistan</span>
  </a>
</li>
<li className="flex items-start gap-2">
  <MessageCircle size={16} className="mt-0.5 text-indigo-400" />
  <a href="https://wa.me/971555870325" target="_blank" rel="noreferrer" className="hover:text-white transition">
    +971 55 587 0325 <span className="text-stone-500">· UAE</span>
  </a>
</li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-indigo-400" />
                <span>UAE, Pakistan · Working globally</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 text-indigo-400" />
                <span>Replies within 24 hours</span>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-stone-900 text-sm font-semibold hover:bg-indigo-50 transition"
            >
              Start a project
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {year} Daniyal Dynihmind. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind · Deployed on Vercel</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-indigo-400 hover:text-white transition"
          >
            <ArrowUp size={14} /> Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}