import { motion } from 'framer-motion'
import { Star, Quote, Mic, Building2, Code2, ArrowUpRight, MessageSquarePlus } from 'lucide-react'
import { lift } from './motion'


// Add REAL client reviews here after a project is delivered.
// When this list has at least one review, the section shows review cards automatically.
// Example:
// {
//   name: 'Client name',
//   role: 'Role, Company',
//   project: 'What you built for them',
//   rating: 5,
//   text: 'Their exact words',
//   link: 'https://link-to-the-review-or-linkedin-recommendation',
// },
const testimonials = []


// Proof visitors can check themselves, shown until real reviews are added
const proof = [
  {
    icon: Mic,
    title: 'Talk to my AI receptionist',
    text: 'See live appointment slots for a Dubai clinic. Request a guest code to talk to Sara, who books after you confirm and emails the clinic.',
    cta: 'Try the live demo',
    href: 'https://dunehaven-reception-desk.vercel.app/',
    color: 'from-indigo-500 to-violet-500',
  },
  {
    icon: Building2,
    title: 'Explore a full PropTech platform',
    text: 'Browse DiyarIQ listings across 4 Emirates and check the live Python API documentation.',
    cta: 'Open API docs',
    href: 'https://diyariq-api.vercel.app/docs',
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    icon: Code2,
    title: 'Read the code and READMEs',
    text: 'Most projects are public, with setup guides, architecture diagrams and screenshots.',
    cta: 'View GitHub',
    href: 'https://github.com/Daniyal-Dynihmind',
    color: 'from-cyan-500 to-teal-500',
  },
]

const card =
  'group relative hover:z-10 overflow-hidden bg-white/85 backdrop-blur-md rounded-3xl p-7 border border-white shadow-sm hover:shadow-2xl transition-shadow flex flex-col'

const reveal = (i) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, delay: i * 0.12 },
})


function ReviewCard({ t, i }) {
  const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2)
  return (
    <motion.figure {...reveal(i)} {...lift} className={card}>
      <Quote className="text-indigo-200" size={34} />
      <blockquote className="mt-4 text-stone-700 leading-relaxed flex-1">“{t.text}”</blockquote>

      <div className="mt-5 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star key={idx} size={15} className={idx < t.rating ? 'text-amber-400 fill-amber-400' : 'text-stone-300'} />
        ))}
      </div>

      <figcaption className="mt-4 flex items-center gap-3">
        <span className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold flex items-center justify-center">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block font-bold text-stone-900">{t.name}</span>
          <span className="block text-xs text-stone-500">{t.role}</span>
        </span>
      </figcaption>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-semibold">{t.project}</span>
        {t.link && (
          <a href={t.link} target="_blank" rel="noreferrer" className="font-semibold text-stone-500 hover:text-indigo-600">
            View original ↗
          </a>
        )}
      </div>
    </motion.figure>
  )
}


function ProofCard({ p, i }) {
  const Icon = p.icon
  return (
    <motion.a href={p.href} target="_blank" rel="noreferrer" {...reveal(i)} {...lift} className={card}>
      <div className={`pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br ${p.color} opacity-0 blur-3xl group-hover:opacity-25 transition duration-500`} />
      <span className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-lg`}>
        <Icon className="text-white" size={22} />
      </span>
      <h3 className="relative mt-5 text-xl font-bold text-stone-900">{p.title}</h3>
      <p className="relative mt-2 text-sm text-stone-600 leading-relaxed flex-1">{p.text}</p>
      <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600">
        {p.cta}
        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
      </span>
    </motion.a>
  )
}


export default function Testimonials() {
  const hasReviews = testimonials.length > 0

  return (
    <section id="proof" className="relative py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">
            {hasReviews ? 'Testimonials' : 'Proof of Work'}
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-stone-900">
            {hasReviews ? 'What clients say' : "Don't take my word for it"}
          </h2>
          <p className="mt-4 text-stone-600">
            {hasReviews
              ? 'Feedback from people I have built products for.'
              : 'Every project here is live. Try it yourself before we talk.'}
          </p>
        </motion.div>


        <div className="grid md:grid-cols-3 gap-6">
          {hasReviews
            ? testimonials.map((t, i) => <ReviewCard key={t.name} t={t} i={i} />)
            : proof.map((p, i) => <ProofCard key={p.title} p={p} i={i} />)}
        </div>


        {!hasReviews && (
          <motion.a
            href="#contact"
            {...reveal(3)}
            className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 p-5 rounded-2xl border border-dashed border-stone-300 bg-white/60 text-center text-sm text-stone-600 hover:border-indigo-300 hover:text-indigo-700 transition"
          >
            <MessageSquarePlus size={18} />
            Client reviews will appear here as projects are delivered. Want to be next?
          </motion.a>
        )}
      </div>
    </section>
  )
}