'use client'

import { useState } from 'react'
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from './ui/button'

const socialLinks = [
  { icon: Github, href: 'https://github.com/votrecompte', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/votrecompte',
    label: 'LinkedIn',
  },
  { icon: Twitter, href: 'https://twitter.com/votrecompte', label: 'Twitter' },
  { icon: Mail, href: 'mailto:votre.email@exemple.com', label: 'Email' },
]

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Veuillez remplir tous les champs')
      return
    }
    toast.success('Message envoyé avec succès !')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value })

  return (
    <section
      id='contact'
      className='relative py-20 lg:py-32 bg-gray-950 text-gray-100 dark:bg-gray-100 dark:text-gray-900 transition-colors duration-500'
    >
      <div className='relative max-w-6xl mx-auto px-6'>
        <h2 className='text-4xl md:text-5xl font-bold mb-16 text-center'>
          <span className='bg-linear-to-r from-cyan-400 via-teal-500 to-teal-500 bg-clip-text text-transparent'>
            Contact
          </span>
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
          {/* Formulaire */}
          <div className='backdrop-blur-md bg-gray-900/40 dark:bg-gray-200/10 border border-gray-700 dark:border-gray-400 rounded-3xl p-8 shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-all duration-500'>
            <h3 className='text-2xl font-semibold mb-6 text-gray-50 dark:text-gray-900'>
              Envoyez-moi un message
            </h3>
            <form onSubmit={handleSubmit} className='space-y-4'>
              <input
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                placeholder='Votre nom'
                className='w-full px-4 py-3 rounded-2xl border border-gray-700 dark:border-gray-400 bg-gray-800 dark:bg-gray-50 text-gray-100 dark:text-gray-900 focus:ring-2 focus:ring-cyan-400 outline-none transition-all'
              />
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='votre.email@exemple.com'
                className='w-full px-4 py-3 rounded-2xl border border-gray-700 dark:border-gray-400 bg-gray-800 dark:bg-gray-50 text-gray-100 dark:text-gray-900 focus:ring-2 focus:ring-cyan-400 outline-none transition-all'
              />
              <textarea
                name='message'
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder='Votre message...'
                className='w-full px-4 py-3 rounded-2xl border border-gray-700 dark:border-gray-400 bg-gray-800 dark:bg-gray-50 text-gray-100 dark:text-gray-900 focus:ring-2 focus:ring-cyan-400 outline-none resize-none transition-all'
              />

              <Button
                type='submit'
                size='lg'
                className='w-full btn-primary group inline-flex items-center justify-center gap-2 bg-linear-to-r from-cyan-500 to-teal-500 text-white hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all'
              >
                <Send className='w-5 h-5 transform group-hover:translate-x-1 transition-transform' />
                Envoyer
              </Button>
            </form>
          </div>

          {/* Liens sociaux */}
          <div className='backdrop-blur-md bg-gray-900/40 dark:bg-gray-200/10 border border-gray-700 dark:border-gray-400 rounded-3xl p-8 shadow-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] transition-all duration-500 flex flex-col justify-center'>
            <h3 className='text-2xl font-semibold mb-6 text-gray-50 dark:text-gray-900'>
              Retrouvez-moi sur
            </h3>
            <div className='space-y-4'>
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-4 p-4 rounded-2xl bg-gray-800 dark:bg-gray-50 hover:bg-cyan-500/20 dark:hover:bg-cyan-500/20 text-gray-100 dark:text-gray-900 transition-all duration-300 group'
                  >
                    <div className='w-12 h-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 flex items-center justify-center transition-colors group-hover:bg-cyan-400/20'>
                      <Icon className='w-6 h-6' />
                    </div>
                    <span className='font-medium'>{social.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
