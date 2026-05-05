import { lazy, Suspense } from "react"

const About = lazy(() => import("../components/About"))
const Contact = lazy(() => import("../components/Contact"))
const Hero = lazy(() => import("../components/Hero"))
const Projects = lazy(() => import("../components/Projects"))
const Resume = lazy(() => import("../components/Resume"))
const Services = lazy(() => import("../components/Services"))
const Skills = lazy(() => import("../components/Skills"))

function HomePage() {
  return (
    <main>
      <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Services />
        <Projects />
        <Contact />
      </Suspense>
    </main>
  )
}

export default HomePage
