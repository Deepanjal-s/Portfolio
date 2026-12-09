import NavLinks from './NavLinks'

function MobileMenu({ isOpen, onNavigate, activeHref = '' }) {
  return (
    <div
      id="mobile-menu"
      hidden={!isOpen}
      className="navbar-mobile-menu"
    >
      <NavLinks
        onNavigate={onNavigate}
        className="navbar-links--mobile"
        activeHref={activeHref}
      />
    </div>
  )
}

export default MobileMenu
