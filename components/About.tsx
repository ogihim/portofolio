'use client'

import Image from 'next/image'
import { Download } from 'lucide-react'
import profileImage from '@/assets/avatar.jpg'
import Link from 'next/link'

const About = () => {
  return (
    <section className='relative overflow-hidden bg-gray-950 dark:bg-gray-100 text-white dark:text-gray-900 py-20 lg:py-32'>
      {/* Overlay sombre pour profondeur */}
      <div className='absolute inset-0 bg-black/40 dark:bg-gray-100/10 pointer-events-none'></div>

      <div className='relative container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center z-10'>
        {/* Texte */}
        <div className='space-y-6'>
          <h2 className='text-4xl lg:text-5xl font-bold leading-tight'>
            Informaticien passionné,{' '}
            <span className='text-cyan-400 dark:text-cyan-500'>
              développeur & analyste
            </span>
          </h2>

          <p className='text-lg text-gray-200 dark:text-gray-800 leading-relaxed'>
            {
              "Je combine expertise technique et vision analytique pour concevoir des solutions innovantes, performantes et centrées sur les besoins des utilisateurs. Mon expérience couvre le développement full stack et l'analyse de données, du concept à la mise en production."
            }
          </p>

          <p className='text-lg text-gray-200 dark:text-gray-800 leading-relaxed'>
            {
              "Mon objectif est d'utiliser la technologie pour résoudre des  problèmes concrets, créer de la valeur et contribuer à des projets porteurs de sens."
            }
          </p>

          <div className='flex flex-col sm:flex-row gap-4 pt-4'>
            <Link
              href='#contact'
              className='inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-linear-to-r from-cyan-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300'
            >
              Télécharger mon CV
              <Download className='w-5 h-5 animate-bounce' />
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className='relative flex justify-center items-center'>
          <div className='absolute inset-0 bg-linear-to-t from-cyan-500/20 to-transparent rounded-2xl pointer-events-none'></div>
          <Image
            src={profileImage}
            alt='Photo professionnelle du développeur'
            className='w-full h-[500px] object-cover rounded-2xl shadow-2xl'
            priority
          />
        </div>
      </div>
    </section>
  )
}

export default About
