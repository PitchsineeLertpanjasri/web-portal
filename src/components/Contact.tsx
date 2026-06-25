import { ExternalLink, Link, Mail, MapPin, Phone } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="rounded-3xl border border-violet-100 bg-white/95 p-8 shadow-lg shadow-violet-100">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_minmax(320px,1fr)] lg:items-start">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Hire Me For Internship</h2>
          {/* <p className="mt-4 max-w-2xl text-slate-700">
            I am looking for an internship in Software Development or Software Testing. Please contact me for collaboration on full-stack or data-driven projects.
          </p> */}
          <div className="mt-8 space-y-4 text-slate-700">
            <div className="flex items-start gap-3 text-base">
              <Mail className="mt-1 h-5 w-5 text-violet-500" />
              <p className="font-medium text-slate-900">Email</p>
              <div className="flex flex-col items-start">
                <p>6633167421@student.chula.ac.th</p>
                <p>janny20.1.2549@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-base">
              <MapPin className="mt-1 h-5 w-5 text-violet-500" />
              <p className="font-medium text-slate-900">Location</p>
              <div>
                <p>109/169 Ratirom 2, Mahasawat, Bang Kruai, Nonthaburi, 11130</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-base">
              <Phone className="mt-1 h-5 w-5 text-violet-500" />
              <p className="font-medium text-slate-900">Phone</p>
              <div>
                <p>+66 83414 9494</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-violet-100 bg-purple-50 p-6">
          <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Social</p>
          <div className="space-y-3">
            <a
              href="https://github.com/PitchsineeLertpanjasri"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-3xl border border-violet-100 bg-white px-4 py-4 text-slate-700 transition hover:border-violet-300 hover:bg-violet-50"
            >
              <ExternalLink className="h-5 w-5 text-violet-500" />
              <span>github profile</span>
            </a>
            <a
              href="https://linkedin.com/in/pitchsinee-lertpanjasri-16278a2a3"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-3xl border border-violet-100 bg-white px-4 py-4 text-slate-700 transition hover:border-violet-300 hover:bg-violet-50"
            >
              <Link className="h-5 w-5 text-violet-500" />
              <span>linkedin profile</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
