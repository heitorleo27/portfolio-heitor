import { useEffect, useState } from 'react'

import { FaArrowUp } from 'react-icons/fa'

import { useTheme } from '../context/ThemeContext'

function BackToTop() {
  const [visible, setVisible] =
    useState(false)

  const { theme } = useTheme()

  const isDark = theme === 'dark'

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setVisible(true)
      } else {
        setVisible(false)
      }
    }

    window.addEventListener(
      'scroll',
      toggleVisibility
    )

    return () =>
      window.removeEventListener(
        'scroll',
        toggleVisibility
      )
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-24 right-8 z-50 p-4 rounded-2xl shadow-2xl transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10 pointer-events-none'
      } ${
        isDark
          ? 'bg-cyan-500 hover:bg-cyan-400 text-white'
          : 'bg-cyan-500 hover:bg-cyan-600 text-white'
      }`}
    >
      <FaArrowUp />
    </button>
  )
}

export default BackToTop