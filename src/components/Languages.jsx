import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Languages() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'Languages',

      items: [
        {
          name: 'Portuguese',
          level: 'Native',
        },

        {
          name: 'English',
          level: 'Intermediate',
        },

        {
          name: 'Spanish',
          level: 'Basic',
        },
      ],
    },

    pt: {
      title: 'Idiomas',

      items: [
        {
          name: 'Português',
          level: 'Nativo',
        },

        {
          name: 'Inglês',
          level: 'Intermediário',
        },

        {
          name: 'Espanhol',
          level: 'Básico',
        },
      ],
    },

    es: {
      title: 'Idiomas',

      items: [
        {
          name: 'Portugués',
          level: 'Nativo',
        },

        {
          name: 'Inglés',
          level: 'Intermedio',
        },

        {
          name: 'Español',
          level: 'Básico',
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="languages"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-900'
          : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.title} />

        <div className="grid md:grid-cols-3 gap-8">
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
              className={`rounded-[32px] border p-8 text-center transition duration-300 hover:-translate-y-2 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 hover:border-cyan-400/40'
                  : 'bg-slate-100 border-slate-200 shadow-lg hover:border-cyan-500/40'
              }`}
            >
              <h3 className="text-2xl font-black mb-4">
                {item.name}
              </h3>

              <p className="text-cyan-400 font-semibold">
                {item.level}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Languages