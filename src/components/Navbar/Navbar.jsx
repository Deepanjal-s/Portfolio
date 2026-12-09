import { useState, useEffect, useRef } from 'react'
import NavBrand from './NavBrand'
import NavLinks from './NavLinks'
import MobileMenuButton from './MobileMenuButton'
import MobileMenu from './MobileMenu'
import ThemeToggle from './ThemeToggle'
import { NAV_LINKS } from './navConfig'
import { useTheme } from '../../hooks/useTheme'
import './Navbar.css'

const DESKTOP_MEDIA_QUERY = '(min-width: 48rem)'
const SCROLL_THRESHOLD = 8
const ACTIVE_SECTION_OFFSET = 120

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const { theme, toggleTheme } = useTheme()
  const menuButton = useRef(null)

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const handleMenuKeyDown = (event) => {
    if (event.key === 'Escape' && isMobileMenuOpen) {
      closeMobileMenu()
      menuButton.current?.focus()
    }
  }

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MEDIA_QUERY)

    const handleViewPortChange = (event) => {
      if (event.matches) {
        setIsMobileMenuOpen(false)
      }
    }

    media.addEventListener('change', handleViewPortChange)
    return () => media.removeEventListener('change', handleViewPortChange)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.getElementById(href.slice(1)),
    ).filter(Boolean)

    const updateScrollPosition = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
      const active = sections.findLast((section) => section.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET)
      setActiveSection(active ? `#${active.id}` : '#home')
    }

    updateScrollPosition()
    window.addEventListener('scroll', updateScrollPosition, { passive: true })
    window.addEventListener('resize', updateScrollPosition)
    return () => {
      window.removeEventListener('scroll', updateScrollPosition)
      window.removeEventListener('resize', updateScrollPosition)
    }
  }, [])

  return (
    <header className={`navbar-header${isScrolled ? ' navbar-header--scrolled' : ''}`}>
      <div className="navbar-float">
        <nav className="navbar-pill" aria-label="Primary" onKeyDown={handleMenuKeyDown}>
          <NavBrand onNavigate={closeMobileMenu} />

          <NavLinks
            onNavigate={closeMobileMenu}
            className="navbar-links--desktop"
            activeHref={activeSection}
          />

          <div className="navbar-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <MobileMenuButton
              ref={menuButton}
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
            />
          </div>

          <MobileMenu
            isOpen={isMobileMenuOpen}
            onNavigate={closeMobileMenu}
            activeHref={activeSection}
          />
        </nav>
      </div>
    </header>
  )
}

export default Navbar
