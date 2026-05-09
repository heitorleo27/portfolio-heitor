import { motion } from 'framer-motion'

import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Contact() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'Contact',
      subtitle:
        "Let's talk! Feel free to contact me.",
    },

    pt: {
      title: 'Contato',
      subtitle:
        'Vamos conversar! Sinta-se à vontade para entrar em contato.',
    },

    es: {
      title: 'Contacto',
      subtitle:
        '¡Hablemos! No dudes en contactarme.',
    },
  }

  const t = content[language]

  return (
    <section
      id="contact"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-950'
          : 'bg-slate-50'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle title={t.title} />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`rounded-[32px] border p-10 md:p-14 transition duration-300 hover:-translate-y-2 ${
            isDark
              ? 'bg-slate-900 border-slate-800 hover:border-cyan-400/40'
              : 'bg-white border-slate-200 shadow-lg hover:border-cyan-500/40'
          }`}
        >
          <p
            className={`text-lg mb-10 ${
              isDark
                ? 'text-slate-300'
                : 'text-slate-700'
            }`}
          >
            {t.subtitle}
          </p>

          <div className="space-y-6">
            <a
              href="mailto:heitornovaes.dev@gmail.com"
              className="flex items-center gap-4 text-lg hover:text-cyan-400 transition duration-300"
            >
              <FaEnvelope />
              heitornovaes.dev@gmail.com
            </a>

            <a
              href="https://linkedin.com/in/heitor-novaes"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-lg hover:text-cyan-400 transition duration-300"
            >
              <FaLinkedin />
              linkedin.com/in/heitor-novaes
            </a>

            <a
              href="https://github.com/heitorleo27"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-lg hover:text-cyan-400 transition duration-300"
            >
              <FaGithub />
              github.com/heitorleo27
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact