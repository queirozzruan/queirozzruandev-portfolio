import { useEffect } from 'react'

export default function useSectionReveal() {
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const elements = [...document.querySelectorAll<HTMLElement>('main > section, main > footer')]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -16px 0px' },
    )
    for (const element of elements) {
      if (element.getBoundingClientRect().top >= innerHeight) {
        element.classList.add('reveal-pending')
        observer.observe(element)
      }
    }
    function revealAll() {
      if (motion.matches) {
        observer.disconnect()
        elements.forEach((element) => element.classList.remove('reveal-pending'))
      }
    }
    motion.addEventListener('change', revealAll)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', revealAll)
      elements.forEach((element) => element.classList.remove('reveal-pending'))
    }
  }, [])
}
