import { useState } from 'react'

import {
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from 'react-icons/fa'

import { useLanguage } from './context/LanguageContext'
import { useTheme } from './context/ThemeContext'
import BackToTop from './components/BackToTop'

import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Languages from './components/Languages'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const { language, setLanguage } = useLanguage()

  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  const [menuOpen, setMenuOpen] = useState(false)

  const content = {
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        experience: 'Experience',
        education: 'Education',
        skills: 'Skills',
        projects: 'Projects',
        languages: 'Languages',
        contact: 'Contact',
      },
    },

    pt: {
      nav: {
        home: 'Início',
        about: 'Sobre',
        experience: 'Experiência',
        education: 'Educação',
        skills: 'Habilidades',
        projects: 'Projetos',
        languages: 'Idiomas',
        contact: 'Contato',
      },
    },

    es: {
      nav: {
        home: 'Inicio',
        about: 'Sobre mí',
        experience: 'Experiencia',
        education: 'Educación',
        skills: 'Habilidades',
        projects: 'Proyectos',
        languages: 'Idiomas',
        contact: 'Contacto',
      },
    },
  }

  const t = content[language]

  return (
    <div
      className={
        isDark
          ? 'bg-slate-950 text-white'
          : 'bg-slate-50 text-slate-900'
      }
    >
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition duration-300 ${
          isDark
            ? 'bg-slate-950/80 border-slate-800'
            : 'bg-white/80 border-slate-200'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a
            href="#home"
            className="text-2xl font-black text-cyan-400"
          >
            Heitor
          </a>

          {/* DESKTOP */}
          <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
            <li><a href="#home">{t.nav.home}</a></li>
            <li><a href="#about">{t.nav.about}</a></li>
            <li><a href="#experience">{t.nav.experience}</a></li>
            <li><a href="#education">{t.nav.education}</a></li>
            <li><a href="#skills">{t.nav.skills}</a></li>
            <li><a href="#projects">{t.nav.projects}</a></li>
            <li><a href="#languages">{t.nav.languages}</a></li>
            <li><a href="#contact">{t.nav.contact}</a></li>
          </ul>

          {/* RIGHT */}
          <div className="hidden lg:flex items-center gap-4">
            {/* LANGUAGE */}
            <div
              className={`flex items-center rounded-full border p-1 ${
                isDark
                  ? 'border-slate-700'
                  : 'border-slate-300'
              }`}
            >
              {['en', 'pt', 'es'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-4 py-1 rounded-full text-sm transition duration-300 ${
                    language === lang
                      ? 'bg-cyan-500 text-white'
                      : ''
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* THEME */}
            <button
              onClick={toggleTheme}
              className="text-xl hover:text-cyan-400 transition duration-300"
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            className={`lg:hidden px-6 pb-6 flex flex-col gap-4 ${
              isDark
                ? 'bg-slate-950'
                : 'bg-white'
            }`}
          >
            <a href="#home">{t.nav.home}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#education">{t.nav.education}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#languages">{t.nav.languages}</a>
            <a href="#contact">{t.nav.contact}</a>

            <div className="flex gap-3 pt-4">
              {['en', 'pt', 'es'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-4 py-2 rounded-xl ${
                    language === lang
                      ? 'bg-cyan-500 text-white'
                      : 'border'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}

              <button
                onClick={toggleTheme}
                className="px-4 py-2 border rounded-xl"
              >
                {isDark ? <FaSun /> : <FaMoon />}
              </button>
            </div>
          </div>
        )}
      </header>

      <Hero />

      <About />

      <Experience />

      <Education />

      <Skills />

      <Projects />

      <Languages />

      <Contact />

      <Footer />

      <BackToTop />
    </div>
  )
}

export default App