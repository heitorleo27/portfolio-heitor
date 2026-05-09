import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function About() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'About Me',

      text: 'I am a Systems Analysis and Development student with experience in software testing and quality assurance. I enjoy working with technology, solving problems, and continuously improving my technical skills.',
    },

    pt: {
      title: 'Sobre Mim',

      text: 'Sou estudante de Análise e Desenvolvimento de Sistemas com experiência em testes de software e garantia de qualidade. Gosto de trabalhar com tecnologia, resolver problemas e evoluir constantemente minhas habilidades técnicas.',
    },

    es: {
      title: 'Sobre Mí',

      text: 'Soy estudiante de Análisis y Desarrollo de Sistemas con experiencia en pruebas de software y garantía de calidad. Me gusta trabajar con tecnología, resolver problemas y mejorar constantemente mis habilidades técnicas.',
    },
  }

  const t = content[language]

  return (
    <section
      id="about"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-900'
          : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.title} />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`rounded-[32px] border p-10 md:p-14 leading-relaxed text-lg transition duration-300 hover:-translate-y-2 ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-cyan-400/40'
              : 'bg-slate-100 border-slate-200 text-slate-700 shadow-lg hover:border-cyan-500/40'
          }`}
        >
          <p className="max-w-4xl">
            {t.text}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About