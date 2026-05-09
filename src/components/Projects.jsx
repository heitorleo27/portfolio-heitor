import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

import projects from '../data/projects'

function Projects() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const titles = {
    en: 'Projects',
    pt: 'Projetos',
    es: 'Proyectos',
  }

  return (
    <section
      id="projects"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-900'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle title={titles[language]} />

        <div className="space-y-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-10 items-center ${
                index % 2 !== 0
                  ? 'lg:[&>*:first-child]:order-2'
                  : ''
              }`}
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-[32px] shadow-2xl">
                <img
                  src={project.image}
                  alt={project.title[language]}
                  className="w-full h-[420px] object-cover hover:scale-105 transition duration-700"
                />
              </div>

              {/* CONTENT */}
              <div>
                <h3
                  className={`text-3xl md:text-4xl font-black mb-6 ${
                    isDark
                      ? 'text-cyan-400'
                      : 'text-cyan-600'
                  }`}
                >
                  {project.title[language]}
                </h3>

                <p
                  className={`text-lg leading-relaxed ${
                    isDark
                      ? 'text-slate-300'
                      : 'text-slate-700'
                  }`}
                >
                  {project.description[language]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects