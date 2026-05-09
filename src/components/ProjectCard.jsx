import { motion } from 'framer-motion'

import {
  FaGithub,
  FaExternalLinkAlt,
} from 'react-icons/fa'

import { useTheme } from '../context/ThemeContext'

function ProjectCard({
  project,
  language,
  index,
}) {
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      className={`overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-3 ${
        isDark
          ? 'bg-slate-800 border-slate-700 hover:border-cyan-400 hover:shadow-cyan-500/20 hover:shadow-2xl'
          : 'bg-white border-slate-200 hover:border-cyan-500 hover:shadow-2xl'
      }`}
    >
      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title[language]}
          className="w-full h-56 object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-7">
        <h3
          className={`text-2xl font-bold mb-4 ${
            isDark
              ? 'text-cyan-400'
              : 'text-cyan-600'
          }`}
        >
          {project.title[language]}
        </h3>

        <p
          className={`leading-relaxed mb-6 ${
            isDark
              ? 'text-slate-300'
              : 'text-slate-700'
          }`}
        >
          {project.description[language]}
        </p>

        {/* TECHS */}
        <div className="flex flex-wrap gap-3 mb-7">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isDark
                  ? 'bg-slate-700 text-cyan-400'
                  : 'bg-slate-200 text-cyan-700'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-3 rounded-xl font-semibold transition duration-300"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-2 border px-5 py-3 rounded-xl font-semibold transition duration-300 ${
              isDark
                ? 'border-cyan-400 hover:bg-cyan-400 hover:text-slate-900'
                : 'border-cyan-600 hover:bg-cyan-600 hover:text-white'
            }`}
          >
            <FaExternalLinkAlt />
            Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard