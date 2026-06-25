import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
// ArrowRight, Cpu, 

// const features = [
//   { label: 'React + TypeScript', icon: Cpu },
//   { label: 'Tailwind CSS', icon: Sparkles },
//   { label: 'Framer Motion', icon: ArrowRight },
// ]

export default function Hero() {
  return (
    <section
      id="hero"
      className="rounded-[32px] border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100"
    >
      <div className="grid gap-10 lg:items-center">
        {/* lg:grid-cols-[1.35fr_minmax(240px,1fr)] */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
            <Sparkles className="h-4 w-4 text-violet-500" />
            My Portfolio
          </span>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            <span className="text-violet-500">Pitchsinee Lertpanjasri</span>
          </h1>

          {/* <p className=" text-slate-700 sm:text-lg">
            max-w-2xl
            Third-year Computer Engineering and Digital Technology student at Chulalongkorn University seeking a summer internship in Software Development or Software Testing.
          </p> */}

          {/* <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-violet-100 px-6 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-200"
            >
              View Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-violet-100 bg-white px-6 py-3 text-sm text-violet-700 transition hover:border-violet-300 hover:bg-violet-50"
            >
              Contact Me
            </a>
          </div> */}
        </motion.div>

        {/* <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 rounded-3xl border border-violet-100 bg-white/90 p-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.label} className="flex items-center gap-4 rounded-3xl bg-purple-50 p-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-600">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-sm text-slate-700">{feature.label}</p>
              </div>
            )
          })}
        </motion.div> */}
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">About Me</p>
          <h2 className="text-3xl font-semibold text-slate-900">Software Development Intern Candidate</h2>
          <p className="text-slate-700 sm:text-lg">
          Third-year Computer Engineering and Digital Technology student at Chulalongkorn University.
          I’m looking for an internship in Software Development or Software Testing, where I can apply programming skills and support real systems.
          </p>
        </div>
        
        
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
      </div>
    </section>
  )
}
