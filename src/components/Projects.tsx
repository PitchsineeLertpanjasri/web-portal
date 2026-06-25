import { motion } from 'framer-motion'
import { FolderPlus } from 'lucide-react'

const projects = [
  {
    title: 'Investment Portfolio Simulation Platform',
    description: 'Built a web-based investment simulator with NestJS backend and Next.js frontend for performance analysis.',
    tags: ['NestJS', 'React', 'MongoDB', 'Ant Design'],
  },
  {
    title: 'Massage Shop Loyalty & Rating System',
    description: 'Developed a customer loyalty and review system with role-based functionality and automated testing.',
    tags: ['React', 'Cypress', 'Jest', 'Swagger'],
  },
  {
    title: 'Data Drift & Analytics Workflow',
    description: 'Performed data cleaning, EDA, and visualization to generate insights for business reporting.',
    tags: ['Python', 'pandas', 'PyTorch', 'Data Analytics'],
  },
  {
    title: 'Web Application Security Assessment',
    description:
      'Identified and analyzed web vulnerabilities using DVWA. Assessed risks based on OWASP criteria and proposed fixes/mitigations.',
    tags: ['Web Security', 'DVWA', 'OWASP', 'Penetration Testing'],
  },
  {
    title: 'End-to-End Data Science & Big Data Analytics Pipeline',
    description:
      'Built a pipeline using web scraping, data engineering, AI/ML, and visualization. Analyzed academic publication metadata to study co-authorship networks and research trends.',
    tags: ['Web Scraping', 'Data Engineering', 'AI/ML', 'Network Analysis'],
  },
  {
    title: 'Restaurant Reservation Database System',
    description:
      'Designed relational database with ER diagram, schema and referential integrity. Implemented complex SQL queries, stored procedures, and functions for reservation workflows.',
    tags: ['SQL', 'PostgreSQL', 'ER Diagram', 'Stored Procedures'],
  },
  {
    title: 'Computer Vision & IoT on Raspberry Pi (Lab Projects)',
    description:
      'Implemented real-time face detection and blurring using OpenCV and Flask; built OCR pipeline for Thai license plate recognition with EasyOCR; developed hand-gesture recognition game using MediaPipe and Flask.',
    tags: ['OpenCV', 'Raspberry Pi', 'Flask', 'EasyOCR', 'MediaPipe'],
  },
]

const Icon = FolderPlus
export default function Projects() {
  return (
    <section id="projects" className="space-y-8">
      <div className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
        <div className="mb-8 flex items-center gap-4 text-violet-600">
          {/* <Sparkles className="h-6 w-6" /> */}
          <div className="mx-auto">
            <div className="flex gap-3 justify-center">
              <Icon className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Projects</p>
            </div> 
            <h2 className="text-3xl font-semibold text-slate-900">Featured Project Experience</h2>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-violet-100 bg-purple-50 p-6"
            >
              <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
              <p className="mt-3 text-slate-700">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2 justify-center">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-violet-100 bg-white px-3 py-1 text-xs text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
