import { ExternalLink, Link as LucideLink, Sparkles } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { name: 'Home', to: '/' },
  { name: 'Experiences', to: '/experiences' },
  { name: 'Projects', to: '/projects' },
  { name: 'Certificates', to: '/certificates' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-100 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-slate-900 transition hover:text-violet-600">
          <Sparkles className="h-5 w-5 text-violet-400" />
          <span className="font-semibold tracking-tight">Portfolio</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm transition ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-700 hover:text-violet-600'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/PitchsineeLertpanjasri"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-violet-100 bg-white p-2 text-violet-600 transition hover:bg-violet-50"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/pitchsinee-lertpanjasri-16278a2a3"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-violet-100 bg-white p-2 text-violet-600 transition hover:bg-violet-50"
          >
            <LucideLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}
