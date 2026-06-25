export default function Certificates() {
  // List files placed in public/images. Update filenames here or add files to public/images.
  const certFiles = [
    {
      filename: 'zertificate b1.jpg',
      title: 'Goethe Zertifikat B1',
      desc: 'Certified in German language skills level B1 by the Goethe-Institut.',
    },
    {
      filename: 'THNCAcertificate.png',
      title: 'THNCA Training Certificate',
      desc: 'Certificate awarded by THNCA for successful completion of the training program.',
    },
    {
      filename: 'HCCDAcertificate.png',
      title: 'HCCDA Certificate',
      desc: 'Recognition of course completion from HCCDA (technical training).',
    },
    {
      filename: 'AWS_Microservices_and_CI_CD_Pipeline.png',
      title: 'AWS Microservices & CI/CD Pipeline',
      desc: 'AWS training badge for Microservices and CI/CD Pipeline — course and hands-on labs.',
    },
    {
      filename: 'AWS_Cloud_Foundations.png',
      title: 'AWS Cloud Foundations',
      desc: 'AWS Cloud Foundations training badge covering core cloud concepts and services.',
    },
    {
      filename: '504_พิชญ์สินี เลิศปัญจาศรีonlinebootcamp2026.jpg',
      title: 'Online Bootcamp Certificate (2026)',
      desc: 'Certificate of completion for an online bootcamp attended in 2026.',
    },
  ]


  const certs = certFiles.map((cert, i) => {
    const { filename, title, desc } = cert
    const lower = filename.toLowerCase()
    const isPdf = lower.endsWith('.pdf')
    const src = `/images/${encodeURIComponent(filename)}`
    return {
      id: i + 1,
      filename,
      src,
      isPdf,
      title,
      desc,
    }
  })

  return (
    <section className="space-y-6">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.24em] text-violet-600/80">Certificates</p>
        <h2 className="text-3xl font-semibold text-slate-900">Certifications & Courses</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <figure key={c.id} className="rounded-2xl border border-violet-100 bg-white p-4 text-center">
            <img src={c.src} alt={c.title} className="mx-auto h-40 w-auto object-contain" />
            <figcaption className="mt-3 text-sm text-slate-700">
              <strong className="block text-slate-900">{c.title}</strong>
              <span className="block mt-1">{c.desc}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
