import {
  FaGithub,
  FaLinkedin,
  FaHeart,
} from 'react-icons/fa'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Footer() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      text: 'Built with care by Heitor Novaes',
    },

    pt: {
      text: 'Feito com carinho por Heitor Novaes',
    },

    es: {
      text: 'Hecho con cariño por Heitor Novaes',
    },
  }

  const t = content[language]

  return (
    <footer
      className={`border-t py-10 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-950 border-slate-800'
          : 'bg-white border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div
          className={`flex items-center gap-2 ${
            isDark
              ? 'text-slate-400'
              : 'text-slate-600'
          }`}
        >
          {t.text}

          <FaHeart className="text-cyan-400" />
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/heitorleo27"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-cyan-400 hover:-translate-y-1 transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/heitor-novaes"
            target="_blank"
            rel="noreferrer"
            className="text-2xl hover:text-cyan-400 hover:-translate-y-1 transition duration-300"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer