import Hero from '../components/Hero'
// import AboutMe from '../components/AboutMe'
import Skills from '../components/Skills'
// import Experience from '../components/Experience'
// import Projects from '../components/Projects'
import Education from '../components/Education'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      {/* <AboutMe /> */}
      <Skills />
      {/* <Experience />
      <Projects /> */}
      <Education />
      <Contact />
    </div>
  )
}
