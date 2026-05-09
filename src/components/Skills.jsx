import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Skills() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'Skills',

      technical: 'Hard Skills',

      soft: 'Soft Skills',

      tech: [
        'HTML, CSS, JavaScript',
        'React + Vite',
        'Postman (API Testing)',
        'Git & GitHub',
        'Software Testing',
      ],

      softSkills: [
        'Teamwork',
        'Fast Learner',
        'Communication',
        'Problem Solving',
        'Attention to Detail',
      ],
    },

    pt: {
      title: 'Habilidades',

      technical: 'Hard Skills',

      soft: 'Soft Skills',

      tech: [
        'HTML, CSS, JavaScript',
        'React + Vite',
        'Postman (Testes de API)',
        'Git & GitHub',
        'Testes de Software',
      ],

      softSkills: [
        'Trabalho em Equipe',
        'Aprendizado Rápido',
        'Comunicação',
        'Resolução de Problemas',
        'Atenção aos Detalhes',
      ],
    },

    es: {
      title: 'Habilidades',

      technical: 'Hard Skills',

      soft: 'Soft Skills',

      tech: [
        'HTML, CSS, JavaScript',
        'React + Vite',
        'Postman (Pruebas API)',
        'Git & GitHub',
        'Pruebas de Software',
      ],

      softSkills: [
        'Trabajo en Equipo',
        'Aprendizaje Rápido',
        'Comunicación',
        'Resolución de Problemas',
        'Atención a los Detalles',
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="skills"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-950'
          : 'bg-slate-50'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.title} />

        <div className="grid md:grid-cols-2 gap-8">
          {/* TECH */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`rounded-[32px] border p-8 transition duration-300 hover:-translate-y-2 ${
              isDark
                ? 'bg-slate-900 border-slate-800 hover:border-cyan-400/40'
                : 'bg-white border-slate-200 shadow-lg hover:border-cyan-500/40'
            }`}
          >
            <h3 className="text-2xl font-black mb-8 text-cyan-400">
              {t.technical}
            </h3>

            <div className="flex flex-wrap gap-4">
              {t.tech.map((skill, index) => (
                <span
                  key={index}
                  className={`px-5 py-3 rounded-2xl text-sm font-semibold transition duration-300 hover:scale-105 ${
                    isDark
                      ? 'bg-slate-800 hover:bg-cyan-500'
                      : 'bg-slate-100 hover:bg-cyan-500 hover:text-white'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* SOFT */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.15,
            }}
            viewport={{ once: true }}
            className={`rounded-[32px] border p-8 transition duration-300 hover:-translate-y-2 ${
              isDark
                ? 'bg-slate-900 border-slate-800 hover:border-cyan-400/40'
                : 'bg-white border-slate-200 shadow-lg hover:border-cyan-500/40'
            }`}
          >
            <h3 className="text-2xl font-black mb-8 text-cyan-400">
              {t.soft}
            </h3>

            <div className="flex flex-wrap gap-4">
              {t.softSkills.map((skill, index) => (
                <span
                  key={index}
                  className={`px-5 py-3 rounded-2xl text-sm font-semibold transition duration-300 hover:scale-105 ${
                    isDark
                      ? 'bg-slate-800 hover:bg-cyan-500'
                      : 'bg-slate-100 hover:bg-cyan-500 hover:text-white'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills