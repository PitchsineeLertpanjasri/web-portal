import { motion } from 'framer-motion'
// import { Code, Database, Cpu, ShieldCheck } from 'lucide-react'

const skillGroups = [
  {
    title: 'Frontend / Web',
    skills: ['React', 'TypeScript', 'Preact', 'Ant Design'],
    // icon: Code,
  },
  {
    title: 'Backend / Data',
    skills: ['Golang', 'PostgreSQL', 'gRPC', 'NestJS'],
    // icon: Database,
  },
  {
    title: 'AI / Machine Learning',
    skills: ['Python', 'PyTorch', 'scikit-learn', 'Data Analytics'],
    // icon: Cpu,
  },
  // {
  //   title: 'Software Testing',
  //   skills: ['Cypress', 'Jest', 'Black-box Testing', 'Test Automation'],
  //   icon: ShieldCheck,
  // },
]

export default function Skills() {
  return (
    <section id="skills" className="space-y-8">
      <div className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
        <div className="mb-8 flex items-center gap-4 text-violet-600">
          <h2 className="text-3xl font-semibold text-slate-900">Skills & Technologies</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => {
            // const Icon = group.icon
            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-violet-100 bg-purple-50 p-6"
              >
                {/* <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                  <Icon className="h-5 w-5" />
                </div> */}
                <h3 className="text-xl font-semibold text-slate-900">{group.title}</h3>
                <ul className="mt-5 space-y-2 text-slate-700">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-2xl bg-white px-3 py-2 text-sm shadow-sm shadow-violet-50">
                      {skill}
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
