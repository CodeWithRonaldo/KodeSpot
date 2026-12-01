import { useEffect, useState, type MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import styles from './App.module.css'

function ScrollManager() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const targetId = decodeURIComponent(hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash, pathname])

  return null
}

function SiteLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const closeMenu = () => setIsMenuOpen(false)
  const goToServices = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu()
    if (pathname === '/') {
      event.preventDefault()
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
    }
  }
  const navClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.navLink} ${styles.activeNavLink}` : styles.navLink

  return (
    <div className={styles.siteShell}>
      <header className={styles.header}>
        <Link className={styles.logoLink} to="/" onClick={closeMenu}>
          <img className={styles.logoImage} src="/kodespot-logo.png" alt="KodeSpot" />
        </Link>
        <button
          aria-controls="primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          id="primary-navigation"
        >
          <NavLink className={navClassName} end onClick={closeMenu} to="/">
            Home
          </NavLink>
          <NavLink className={navClassName} onClick={closeMenu} to="/about">
            About
          </NavLink>
          <NavLink className={styles.navLink} onClick={goToServices} to="/#services">
            Services
          </NavLink>
          <NavLink className={styles.navContact} onClick={closeMenu} to="/contact">
            Contact
          </NavLink>
        </nav>
      </header>
      <main className={styles.routeContent}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <Link className={styles.footerLogo} to="/" onClick={closeMenu}>
          <img className={styles.footerLogoImage} src="/kodespot-logo.png" alt="KodeSpot" />
        </Link>
        <span className={styles.footerNote}>Thoughtful work. Built together.</span>
        <Link className={styles.backToTop} to="/">BACK TO HOME ↑</Link>
      </footer>
      <ScrollManager />
    </div>
  )
}

export default SiteLayout
