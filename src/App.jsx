import useSmoothScroll from './hooks/useSmoothScroll.js'
import Stage from './three/Stage.jsx'
import Nav from './components/Nav.jsx'
import Frame from './components/Frame.jsx'
import Hero from './components/Hero.jsx'
import Atmospheric from './components/Atmospheric.jsx'
import Skills from './components/Skills.jsx'
import Gallery from './components/Gallery.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import { about } from './data/content.js'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Stage />
      <Nav />
      <Frame />
      <div className="grain" aria-hidden />

      <main className="content">
        <Hero />                                  {/* 1 cinematic        */}
        <Atmospheric data={about} id="about" />   {/* 2 slow atmospheric */}
        <Skills id="skills" />                     {/* 3 grid             */}
        <Gallery id="work" />                      {/* 4 horizontal pin   */}
        <Experience id="experience" />            {/* 5 list             */}
        <Footer />                                 {/* 6 minimal          */}
      </main>
    </>
  )
}
