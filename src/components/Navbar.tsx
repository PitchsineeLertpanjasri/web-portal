import { useState } from 'react'
import { ExternalLink, Link as LucideLink, Sparkles, Menu, X } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { name: 'Home', to: '/' },
  { name: 'Experiences', to: '/experiences' },
  { name: 'Projects', to: '/projects' },
  { name: 'Certificates', to: '/certificates' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-violet-100 bg-white/95 backdrop-blur-xl shadow-sm shadow-violet-100/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-slate-900 transition hover:text-violet-600">
            <Sparkles className="h-5 w-5 text-violet-400" />
            <span className="font-semibold tracking-tight">Portfolio</span>
          </Link>

          {/* Desktop nav */}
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

          <div className="hidden items-center gap-3 md:flex">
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
          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((s) => !s)}
              className="rounded-md p-2 text-slate-700 hover:bg-violet-50 hover:text-violet-600"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {open && (
          <div className="md:hidden border-t border-violet-100 bg-white/95">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm ${isActive ? 'text-violet-600 font-semibold' : 'text-slate-700 hover:text-violet-600'}`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        )}
      </header>
  )
}
