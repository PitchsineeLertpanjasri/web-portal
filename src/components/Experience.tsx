import { motion } from 'framer-motion'
import { Briefcase, Cpu, Database } from 'lucide-react'

const experiences = [
  {
    title: 'Backend Development Intern',
    company: 'Forviz',
    period: 'Summer 2024',
    details: [
      'Developed backend APIs using Golang',
      'Worked with PostgreSQL and stored procedures via DBeaver',
      'Implemented API endpoints and handled data processing',
      'Learned backend communication with gRPC handlers',
    ],
    icon: Briefcase,
  },
  {
    title: 'Front-End Development Intern',
    company: 'Zettasoft',
    period: 'Summer 2025',
    details: [
      'Built UI components with Preact',
      'Used useMutation and useForm for state and form management',
      'Developed interface components with Ant Design',
      'Integrated frontend data handling and APIs',
    ],
    icon: Cpu,
  },
  {
    title: 'Data Analytics Intern',
    company: 'AIFUL Corporation',
    period: 'Summer 2026 (Current)',
    details: [
      'Analyzed transaction history and credit data for reporting',
      'Performed data cleaning, validation, and EDA',
      'Prepared reports and insights for business analysis',
      'Used Python for data extraction, processing, and visualization',
    ],
    icon: Database,
  },
]
const Icon = Briefcase
export default function Experience() {
  
  return (
    <section id="experience" className="space-y-8">
      <div className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
        <div className="mb-8 flex items-center gap-4 text-violet-600">
          {/* <Sparkles className="h-6 w-6" /> */}
          <div className="mx-auto">
            <div className="flex gap-3 justify-center">
              <Icon className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Experience</p>
            </div>    
            <h2 className="text-3xl font-semibold text-slate-900">Related Work Experience</h2>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {experiences.map((experience) => {
            return (
              <motion.article
                key={experience.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-violet-100 bg-purple-50 p-6"
              >
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{experience.company}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-900">{experience.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{experience.period}</p>
                <ul className="mt-5 space-y-3 text-slate-700">
                  {experience.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm">
                      <span className="mt-1 h-2 w-2 rounded-full bg-purple-300" />
                      <span className="text-start">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
