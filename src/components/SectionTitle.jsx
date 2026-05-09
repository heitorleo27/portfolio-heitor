import { motion } from 'framer-motion'

import { useTheme } from '../context/ThemeContext'

function SectionTitle({ title }) {
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-4 h-4 rounded-full bg-cyan-400" />

        <h2 className="text-4xl md:text-5xl font-black">
          {title}
        </h2>
      </div>

      <div
        className={`w-full h-[1px] ${
          isDark
            ? 'bg-slate-800'
            : 'bg-slate-300'
        }`}
      />
    </motion.div>
  )
}

export default SectionTitle