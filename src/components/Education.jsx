import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Education() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'Education',

      items: [
        {
          course: 'Systems Analysis and Development',

          school: 'Faculdade Senac',

          period: '2024 — 2026',
        },

        {
          course: 'Business Administration',

          school:
            'Instituto de Ensino Superior de Olinda - IESO',

          period: '2016 — 2020',
        },
      ],
    },

    pt: {
      title: 'Educação',

      items: [
        {
          course:
            'Análise e Desenvolvimento de Sistemas',

          school: 'Faculdade Senac',

          period: '2024 — 2026',
        },

        {
          course: 'Administração de Empresas',

          school:
            'Instituto de Ensino Superior de Olinda - IESO',

          period: '2016 — 2020',
        },
      ],
    },

    es: {
      title: 'Educación',

      items: [
        {
          course:
            'Análisis y Desarrollo de Sistemas',

          school: 'Faculdade Senac',

          period: '2024 — 2026',
        },

        {
          course:
            'Administración de Empresas',

          school:
            'Instituto de Ensino Superior de Olinda - IESO',

          period: '2016 — 2020',
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="education"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-900'
          : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.title} />

        <div className="grid md:grid-cols-2 gap-8">
          {t.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className={`rounded-[32px] border p-8 transition duration-300 hover:-translate-y-2 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 hover:border-cyan-400/40'
                  : 'bg-slate-100 border-slate-200 shadow-lg hover:border-cyan-500/40'
              }`}
            >
              <h3 className="text-2xl font-black mb-4">
                {item.course}
              </h3>

              <p className="text-cyan-400 font-semibold mb-3">
                {item.school}
              </p>

              <p
                className={
                  isDark
                    ? 'text-slate-400'
                    : 'text-slate-600'
                }
              >
                {item.period}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education