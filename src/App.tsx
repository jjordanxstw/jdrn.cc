import useSmoothScroll from './hooks/useSmoothScroll'
import Background from './three/Background'
import Nav from './components/Nav'
import Frame from './components/Frame'
import Hero from './components/Hero'
import Atmospheric from './components/Atmospheric'
import Skills from './components/Skills'
import Gallery from './components/Gallery'
import Experience from './components/Experience'
import Footer from './components/Footer'
import { about } from './data/content'

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Background /> {/* 3D Canvas (lazy) or static fallback */}
      <Nav />
      <Frame />
      <div className="grain" aria-hidden />
      <main className="content">
        <Hero /> {/* 1 cinematic        */}
        <Atmospheric data={about} id="about" /> {/* 2 slow atmospheric */}
        <Skills id="skills" /> {/* 3 grid             */}
        <Gallery id="work" /> {/* 4 horizontal pin   */}
        <Experience id="experience" /> {/* 5 list             */}
        <Footer /> {/* 6 minimal          */}
      </main>
    </>
  )
}
