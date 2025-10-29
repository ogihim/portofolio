'use client'

import { Code2, Database, Cpu, Wrench } from 'lucide-react'

interface SkillCategory {
  title: string
  icon: React.ElementType
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Shadcn',
      'JavaScript',
      'TypeScript',
    ],
  },
  {
    title: 'Backend',
    icon: Cpu,
    skills: ['Node.js', 'Express', 'Laravel (PHP)', 'REST API'],
  },
  {
    title: 'Base de données',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Outils & Data',
    icon: Wrench,
    skills: [
      'Git',
      'Docker',
      'Postman',
      'SIG (ArcGis)',
      'Power BI',
      'SPSS',
      'STATA',
      'MaxQDA',
      'Office',
    ],
  },
]

const Skills = () => {
  return (
    <section
      id='skills'
      className='relative py-20 lg:py-32 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 transition-colors duration-500'
    >
      <div className='relative max-w-6xl mx-auto px-6'>
        {/* Titre */}
        <h2 className='text-4xl md:text-5xl font-bold mb-16 text-center'>
          <span className='bg-linear-to-r from-cyan-400 via-teal-500 to-teal-500 bg-clip-text text-transparent'>
            Compétences
          </span>
        </h2>

        {/* Grille de catégories */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8'>
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className='group relative rounded-3xl p-8 bg-white/5 dark:bg-gray-800/20 backdrop-blur-md border border-white/10 dark:border-gray-700 hover:scale-105 hover:shadow-[0_0_25px_rgba(56,189,248,0.25)] transition-all duration-500'
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className='flex items-center mb-6'>
                  <div className='w-12 h-12 rounded-2xl bg-linear-to-r from-cyan-500 to-teal-500 flex items-center justify-center mr-4'>
                    <Icon className='w-6 h-6 text-white' />
                  </div>
                  <h3 className='text-2xl font-semibold'>{category.title}</h3>
                </div>

                {/* Skills */}
                <div className='flex flex-wrap gap-3'>
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className='px-3 py-1 rounded-full text-sm font-medium bg-gray-700/40 dark:bg-gray-300/20 text-gray-200 dark:text-gray-900 hover:bg-cyan-600 hover:text-white dark:hover:bg-cyan-500 dark:hover:text-white transition-all duration-300 cursor-default'
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
