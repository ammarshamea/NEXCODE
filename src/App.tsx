import { useCallback, useEffect, useState } from "react"
import { About } from "./components/About"
import { Achievements } from "./components/Achievements"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Intro } from "./components/Intro"
import { Methodology } from "./components/Methodology"
import { Navbar } from "./components/Navbar"
import { Projects } from "./components/Projects"
import { Services } from "./components/Services"
import { Why } from "./components/Why"
import { LocaleProvider, useLocale } from "./i18n/locale"

export default function App() {
  return (
    <LocaleProvider>
      <Page />
    </LocaleProvider>
  )
}

function Page() {
  const { dict } = useLocale()
  const [live, setLive] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const reveal = useCallback(() => setLive(true), [])
  const finishIntro = useCallback(() => {
    setLive(true)
    setIntroDone(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [introDone])

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <a className="skip-link" href="#main">
        {dict.skip}
      </a>
      <div inert={introDone ? undefined : true}>
        <Navbar markVisible={introDone} />
        <main id="main">
          <Hero live={live} />
          <About />
          <Services />
          <Projects />
          <Achievements />
          <Methodology />
          <Why />
          <Contact />
        </main>
        <Footer />
      </div>
      {!introDone && <Intro onReveal={reveal} onDone={finishIntro} />}
    </>
  )
}
