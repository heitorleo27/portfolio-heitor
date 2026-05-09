import { motion } from 'framer-motion'

import SectionTitle from './SectionTitle'

import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

function Experience() {
  const { language } = useLanguage()
  const { theme } = useTheme()

  const isDark = theme === 'dark'

  const content = {
    en: {
      title: 'Experience',

      jobs: [
        {
          role: 'QA Intern',

          company: 'Di2win Tecnologia',

          period: 'Nov 2024 — Present',

          tasks: [
            'Test web applications and APIs',
            'Use Postman and browser DevTools',
            'Find bugs and report problems',
            'Work with developers in sprint cycles',
            'Help improve system quality',
          ],

          achievementTitle: '★ Achievement',

          achievement:
            'Identified inconsistencies between internal test results and the results reported by the client during validation processes. After analyzing the testing workflow and shared records, I helped identify issues in the registration and execution process used during client-side testing. I collaborated with the team in improving the documentation flow and supporting communication to align the validation process.',
        },

        {
          role: 'Administrative Assistant',

          company: 'E. Nunes Contábil',

          period: '2020 — 2024',

          tasks: [
            'Worked with clients and documentation',
            'Payroll and tax routines',
            'Organization of files and processes',
            'Helped migrate documents to cloud storage',
            'Improved workflow and internal organization',
          ],

          achievementTitle: '★ Achievement',

          achievement:
            'Helped modernize internal operational processes by improving digital organization and document management workflows. Contributed to the implementation of cloud-based file storage, structured client folders, and improvements in accessibility and team productivity.',
        },
      ],
    },

    pt: {
      title: 'Experiência',

      jobs: [
        {
          role: 'Estagiário de QA',

          company: 'Di2win Tecnologia',

          period: 'Nov 2024 — Atual',

          tasks: [
            'Testar aplicações web e APIs',
            'Utilizar Postman e DevTools do navegador',
            'Encontrar bugs e reportar problemas',
            'Trabalhar com desenvolvedores em sprints',
            'Ajudar a melhorar a qualidade do sistema',
          ],

          achievementTitle: '★ Conquista',

          achievement:
            'Identifiquei inconsistências entre os resultados obtidos nos testes internos e os resultados reportados pelo cliente durante os processos de validação. Após analisar o fluxo de testes e os registros compartilhados, ajudei a identificar falhas no processo de execução e preenchimento utilizado durante os testes do cliente. Colaborei com a equipe na melhoria do fluxo de documentação e no alinhamento do processo de validação.',
        },

        {
          role: 'Auxiliar Administrativo',

          company: 'E. Nunes Contábil',

          period: '2020 — 2024',

          tasks: [
            'Atendimento a clientes e documentação',
            'Rotinas fiscais e folha de pagamento',
            'Organização de arquivos e processos',
            'Ajuda na migração de documentos para nuvem',
            'Melhoria de fluxo e organização interna',
          ],

          achievementTitle: '★ Conquista',

          achievement:
            'Contribuí para a modernização dos processos internos do escritório por meio da melhoria da organização digital e do fluxo de gerenciamento de documentos. Auxiliei na implementação de armazenamento em nuvem, estruturação de pastas de clientes e melhorias na acessibilidade e produtividade da equipe.',
        },
      ],
    },

    es: {
      title: 'Experiencia',

      jobs: [
        {
          role: 'Pasante QA',

          company: 'Di2win Tecnologia',

          period: 'Nov 2024 — Actual',

          tasks: [
            'Probar aplicaciones web y APIs',
            'Usar Postman y DevTools del navegador',
            'Encontrar errores y reportar problemas',
            'Trabajar con desarrolladores en sprints',
            'Ayudar a mejorar la calidad del sistema',
          ],

          achievementTitle: '★ Logro',

          achievement:
            'Identifiqué inconsistencias entre los resultados obtenidos en las pruebas internas y los resultados reportados por el cliente durante los procesos de validación. Después de analizar el flujo de pruebas y los registros compartidos, ayudé a identificar fallas en el proceso de ejecución y registro utilizado durante las pruebas del cliente. Colaboré con el equipo en la mejora del flujo de documentación y en la alineación del proceso de validación.',
        },

        {
          role: 'Asistente Administrativo',

          company: 'E. Nunes Contábil',

          period: '2020 — 2024',

          tasks: [
            'Atención al cliente y documentación',
            'Rutinas fiscales y nómina',
            'Organización de archivos y procesos',
            'Ayuda en la migración de documentos a la nube',
            'Mejora del flujo y organización interna',
          ],

          achievementTitle: '★ Logro',

          achievement:
            'Contribuí a la modernización de los procesos internos de la oficina mediante mejoras en la organización digital y en el flujo de gestión documental. Ayudé en la implementación de almacenamiento en la nube, estructuración de carpetas de clientes y mejoras en la accesibilidad y productividad del equipo.',
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="experience"
      className={`py-28 px-6 transition duration-300 ${
        isDark
          ? 'bg-slate-950'
          : 'bg-slate-50'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t.title} />

        <div className="space-y-10">
          {t.jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className={`rounded-[32px] border p-8 md:p-10 transition duration-300 hover:-translate-y-2 ${
                isDark
                  ? 'bg-slate-900 border-slate-800 hover:border-cyan-400/40'
                  : 'bg-white border-slate-200 hover:border-cyan-500/40 shadow-lg'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-2xl font-black">
                    {job.role}
                  </h3>

                  <p className="text-cyan-400 font-semibold">
                    {job.company}
                  </p>
                </div>

                <p
                  className={
                    isDark
                      ? 'text-slate-400'
                      : 'text-slate-600'
                  }
                >
                  {job.period}
                </p>
              </div>

              <ul className="space-y-3">
                {job.tasks.map((task, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 ${
                      isDark
                        ? 'text-slate-300'
                        : 'text-slate-700'
                    }`}
                  >
                    <span className="text-cyan-400 mt-1">
                      ▸
                    </span>

                    {task}
                  </li>
                ))}
              </ul>

              {job.achievement && (
                <div
                  className={`mt-8 p-5 rounded-2xl border ${
                    isDark
                      ? 'bg-slate-950 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-cyan-400 font-bold mb-2">
                    {job.achievementTitle}
                  </p>

                  <p
                    className={
                      isDark
                        ? 'text-slate-300'
                        : 'text-slate-700'
                    }
                  >
                    {job.achievement}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience