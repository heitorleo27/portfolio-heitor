import { useState } from 'react'

import {
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from 'react-icons/fa'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const { language, setLanguage } =
    useLanguage()

  const { theme, toggleTheme } =
    useTheme()

  const [active, setActive] =
    useState('home')

  const [menuOpen, setMenuOpen] =
    useState(false)

  const isDark = theme === 'dark'

  const navItems = {
    en: [
      'home',
      'about',
      'experience',
      'education',
      'skills',
      'projects',
      'languages',
      'contact',
    ],

    pt: [
      'início',
      'sobre',
      'experiência',
      'educação',
      'habilidades',
      'projetos',
      'idiomas',
      'contato',
    ],

    es: [
      'inicio',
      'sobre mí',
      'experiencia',
      'educación',
      'habilidades',
      'proyectos',
      'idiomas',
      'contacto',
    ],
  }

  const sections = [
    'home',
    'about',
    'experience',
    'education',
    'skills',
    'projects',
    'languages',
    'contact',
  ]

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 border-b backdrop-blur-lg transition duration-300 ${
        isDark
          ? 'bg-slate-950/80 border-slate-800'
          : 'bg-white/80 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <a
          href="#home"
          className="text-2xl font-black text-cyan-400"
        >
          HN
        </a>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems[language].map(
            (item, index) => (
              <a
                key={index}
                href={`#${sections[index]}`}
                onClick={() =>
                  setActive(sections[index])
                }
                className={`relative capitalize transition duration-300 hover:text-cyan-400 ${
                  active === sections[index]
                    ? 'text-cyan-400'
                    : ''
                }`}
              >
                {item}

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-400 transition-all duration-300 ${
                    active === sections[index]
                      ? 'w-full'
                      : 'w-0'
                  }`}
                />
              </a>
            )
          )}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          {/* LANGUAGE */}
          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
            className={`px-3 py-2 rounded-xl border outline-none transition duration-300 ${
              isDark
                ? 'bg-slate-900 border-slate-700'
                : 'bg-white border-slate-300'
            }`}
          >
            <option value="en">EN</option>
            <option value="pt">PT</option>
            <option value="es">ES</option>
          </select>

          {/* THEME */}
          <button
            onClick={toggleTheme}
            className={`p-3 rounded-xl transition duration-300 hover:scale-105 ${
              isDark
                ? 'bg-slate-900 hover:bg-cyan-500'
                : 'bg-slate-100 hover:bg-cyan-500 hover:text-white'
            }`}
          >
            {isDark ? <FaSun /> : <FaMoon />}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            className="lg:hidden text-2xl"
          >
            {menuOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div
          className={`lg:hidden border-t px-6 py-6 flex flex-col gap-5 ${
            isDark
              ? 'bg-slate-950 border-slate-800'
              : 'bg-white border-slate-200'
          }`}
        >
          {navItems[language].map(
            (item, index) => (
              <a
                key={index}
                href={`#${sections[index]}`}
                onClick={() => {
                  setActive(sections[index])
                  setMenuOpen(false)
                }}
                className="capitalize hover:text-cyan-400 transition duration-300"
              >
                {item}
              </a>
            )
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar