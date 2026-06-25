import { motion } from 'framer-motion'

export default function AboutMe() {
  return (
    <section id="about" className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">About Me</p>
        <h2 className="text-3xl font-semibold text-slate-900">Software Development Intern Candidate</h2>
        <p className="text-slate-700 sm:text-lg">
          Third-year Computer Engineering and Digital Technology student at Chulalongkorn University.
          I’m looking for a summer internship in Software Development or Software Testing, where I can apply programming skills and support real systems.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-violet-100 bg-purple-50 p-5">
            <p className="text-sm text-violet-600">Objective</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Software / QA Internship</p>
          </div>
          <div className="rounded-3xl border border-violet-100 bg-purple-50 p-5">
            <p className="text-sm text-violet-600">University</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">Chulalongkorn University</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
