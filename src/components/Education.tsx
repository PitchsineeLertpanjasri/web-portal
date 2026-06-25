import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="items-center gap-4 text-violet-600">
          <span className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Education</span>
          <h2 className="text-3xl font-semibold text-slate-900">Education</h2>
        </div>
        <div className="rounded-3xl border border-violet-100 bg-purple-50 p-6">
          <p className="text-sm text-slate-700">B.Eng. in Computer Engineering and Digital Technology</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">Chulalongkorn University</h3>
          <p className="mt-2 text-slate-700">Expected graduation: December 2026</p>
        </div>
      </motion.div>
    </section>
  )
}
