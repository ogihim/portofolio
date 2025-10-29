'use client'

import Image from 'next/image'
import avatarImage from '@/assets/avatar.jpg'
import { motion } from 'framer-motion'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className='relative flex flex-col items-center justify-center min-h-screen text-center bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 pt-24 overflow-hidden'>
      {/* Linear overlays pour profondeur */}
      <div className='absolute inset-0 bg-linear-to-br from-cyan-900/20 via-gray-900/10 to-teal-900/20 pointer-events-none'></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className='relative z-10 max-w-4xl mx-auto animate-fade-in'
      >
        {/* Avatar */}
        <div className='mb-8 inline-block relative'>
          <div className='absolute inset-0 rounded-full blur-2xl bg-linear-to-r from-cyan-400 to-teal-500 opacity-30 animate-glow'></div>
          <Image
            src={avatarImage}
            alt='Photo professionnelle'
            width={160}
            height={160}
            className='relative w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover border-4 border-cyan-400 dark:border-cyan-500 mx-auto'
          />
        </div>

        {/* Nom */}
        <h1 className='text-5xl md:text-7xl font-bold mb-4 tracking-tight'>
          <span className='bg-linear-to-r from-cyan-400 via-teal-500 to-teal-500 bg-clip-text text-transparent'>
            NOE MIHIGO Clovis
          </span>
        </h1>

        {/* Titre */}
        <h2 className='text-2xl md:text-3xl font-semibold mb-6 text-gray-200 dark:text-gray-700'>
          Développeur Full Stack & Analyste de Données
        </h2>

        {/* Tagline */}
        <p className='text-lg md:text-xl text-gray-400 dark:text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed'>
          Je conçois des solutions numériques performantes et basées sur les
          données.
        </p>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
          <Link
            href='#about'
            className='inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-linear-to-r from-cyan-500 to-teal-500 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300'
          >
            Découvrir mon profil
          </Link>

          <Link
            href='#contact'
            className='inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-cyan-500 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300'
          >
            <span className='bg-linear-to-r from-cyan-400 to-teal-500 bg-clip-text text-transparent'>
              Me contacter
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
