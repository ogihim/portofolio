'use client'

import { ExternalLink, Github } from 'lucide-react'
import { projects } from '@/data/projects'
import Image from 'next/image'

const Projects = () => {
  return (
    <section
      id='projects'
      className='relative overflow-hidden py-20 lg:py-32 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 transition-colors duration-500'
    >
      {/* Overlay radial pour profondeur */}
      <div className='absolute inset-0 bg-[radial-linear(circle_at_top_right,rgba(56,189,248,0.1),transparent_60%)] pointer-events-none'></div>

      <div className='relative max-w-7xl mx-auto px-6'>
        {/* Titre */}
        <h2 className='text-4xl md:text-5xl font-bold mb-16 text-center'>
          <span className='bg-linear-to-r from-cyan-400 via-teal-500 to-teal-500 bg-clip-text text-transparent'>
            Mes Projets
          </span>
        </h2>

        {/* Grille de projets */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className='group relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 dark:bg-gray-800/20 dark:border-gray-700 backdrop-blur-md shadow-lg hover:shadow-[0_0_25px_rgba(56,189,248,0.25)] hover:scale-105 transition-all duration-500'
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className='relative h-48 overflow-hidden'>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={500}
                  height={300}
                  className='object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700'
                />
                <div className='absolute inset-0 bg-linear-to-t from-gray-900/80 to-transparent dark:from-gray-800/70'></div>
              </div>

              {/* Contenu */}
              <div className='p-6'>
                <h3 className='text-2xl font-semibold mb-3 text-white group-hover:text-cyan-400 dark:group-hover:text-cyan-300 transition-colors duration-300'>
                  {project.title}
                </h3>

                <p className='text-sm text-gray-300 dark:text-gray-400 leading-relaxed mb-5'>
                  {project.description}
                </p>

                {/* Stack */}
                <div className='flex flex-wrap gap-2 mb-5'>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className='px-3 py-1 rounded-full text-xs font-medium bg-white/10 dark:bg-gray-700/20 text-gray-300 dark:text-gray-200 border border-white/10 dark:border-gray-600'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Boutons */}
                <div className='flex items-center gap-3'>
                  <a
                    href={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-linear-to-r from-cyan-600 to-teal-600 rounded-full font-semibold text-white hover:shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:scale-105 transition-all duration-300'
                  >
                    <ExternalLink className='w-4 h-4' />
                    Voir le projet
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/20 dark:border-gray-600 hover:border-cyan-400 dark:hover:border-cyan-300 hover:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-gray-300 dark:text-gray-200 hover:text-cyan-400 dark:hover:text-cyan-300 transition-all duration-300'
                    >
                      <Github className='w-5 h-5' />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
