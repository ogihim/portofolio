'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ThemeToggle } from './ThemeToogle'

export default function Header() {
  // const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [y, setY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setY(window.scrollY)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header
      className={`fixed w-full backdrop-blur-md z-50 transition-colors duration-300 ${
        y > 100
          ? 'bg-gray-900/70 dark:bg-gray-100/70 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav
        className={`px-6 md:px-12 lg:px-24 mx-auto flex justify-between items-center transition-all duration-300 ${
          y > 100 ? 'py-4' : 'py-6'
        }`}
      >
        <Link
          href='/'
          className='text-xl font-bold text-white dark:text-gray-900 transition-colors'
        >
          Phoenix Ogihim
        </Link>

        <div className='flex items-center gap-4'>
          <Link
            href='#about'
            className='text-lg font-semibold text-gray-200 dark:text-gray-700 hover:text-blue-400 dark:hover:text-blue-500 transition-colors'
          >
            À propos
          </Link>
          <Link
            href='#skills'
            className='text-lg font-semibold text-gray-200 dark:text-gray-700 hover:text-blue-400 dark:hover:text-blue-500 transition-colors'
          >
            Compétences
          </Link>
          <Link
            href='#projects'
            className='text-lg font-semibold text-gray-200 dark:text-gray-700 hover:text-blue-400 dark:hover:text-blue-500 transition-colors'
          >
            Projets
          </Link>
          <Link
            href='#contact'
            className='text-lg font-semibold text-gray-200 dark:text-gray-700 hover:text-blue-400 dark:hover:text-blue-500 transition-colors'
          >
            Contact
          </Link>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
