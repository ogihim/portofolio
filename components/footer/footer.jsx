const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='section-padding bg-gray-900 dark:bg-gray-100  border-gray-700 dark:border-gray-300 text-center py-6'>
      <p className='text-sm text-gray-400 dark:text-gray-700'>
        &copy; {currentYear} Noé Mihigo Clovis, Tous droits réservés. |
        Développeur Full Stack & Analyste de Données
      </p>
    </footer>
  )
}

export default Footer
