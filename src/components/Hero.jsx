import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Hero() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      greeting: "Hello, I'm",
      name: 'Heitor Novaes',

      typing: [
        'QA Intern',
        'Software Testing',
        'Future QA Engineer',
      ],

      intro:
        'I work with software testing and I am learning more about QA and development.',

      cta: 'Get in touch',
      secondary: 'See my work',
    },

    pt: {
      greeting: 'Olá, eu sou',
      name: 'Heitor Novaes',

      typing: [
        'Estagiário de QA',
        'Testes de Software',
        'Futuro Engenheiro de QA',
      ],

      intro:
        'Trabalho com testes de software e estou aprendendo mais sobre QA e desenvolvimento.',

      cta: 'Entre em contato',
      secondary: 'Ver meu trabalho',
    },

    es: {
      greeting: 'Hola, soy',
      name: 'Heitor Novaes',

      typing: [
        'Pasante QA',
        'Pruebas de Software',
        'Futuro Ingeniero QA',
      ],

      intro:
        'Trabajo con pruebas de software y estoy aprendiendo más sobre QA y desarrollo.',

      cta: 'Contáctame',
      secondary: 'Ver mi trabajo',
    },
  }

  const t = content[language]

  const [currentText, setCurrentText] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) =>
        prev === t.typing.length - 1 ? 0 : prev + 1
      )
    }, 2500)

    return () => clearInterval(interval)
  }, [t.typing.length])

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center px-6 relative overflow-hidden transition duration-300 ${
        isDark
          ? 'bg-slate-950 text-white'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full top-[-100px] right-[-100px]" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-cyan-400 text-xl mb-4">
            {t.greeting}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight">
            {t.name}
          </h1>

          <motion.h2
            key={currentText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={`text-2xl md:text-3xl font-semibold mb-6 ${
              isDark
                ? 'text-slate-300'
                : 'text-slate-700'
            }`}
          >
             <span className="text-cyan-400">
               {t.typing[currentText]}
              </span>
          </motion.h2>

          <p
            className={`text-lg leading-relaxed max-w-xl mb-10 ${
              isDark
                ? 'text-slate-400'
                : 'text-slate-600'
            }`}
          >
            {t.intro}
          </p>

          <div className="flex flex-wrap gap-5 mb-10">
            <a
              href="#contact"
              className="bg-cyan-500 hover:bg-cyan-400 hover:scale-105 hover:shadow-cyan-500/40 hover:shadow-xl text-white px-7 py-4 rounded-2xl font-semibold transition duration-300"
            >
              {t.cta}
            </a>

            <a
              href="#projects"
              className={`border px-7 py-4 rounded-2xl font-semibold transition duration-300 hover:scale-105 ${
                isDark
                  ? 'border-cyan-400 hover:bg-cyan-400 hover:text-slate-900'
                  : 'border-cyan-600 hover:bg-cyan-600 hover:text-white'
              }`}
            >
              {t.secondary}
            </a>
          </div>

          <div className="flex gap-5">
            <a
              href="https://github.com/heitorleo27"
              target="_blank"
              rel="noreferrer"
              className="text-3xl hover:text-cyan-400 hover:scale-125 hover:-translate-y-1 transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/heitor-novaes"
              target="_blank"
              rel="noreferrer"
              className="text-3xl hover:text-cyan-400 hover:scale-125 hover:-translate-y-1 transition duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/30 blur-3xl rounded-full" />

            <img
              src="/profile/profile.png"
              alt="Profile"
              className="relative w-[260px] sm:w-[320px] md:w-[420px] rounded-[40px] border border-cyan-400/30 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero