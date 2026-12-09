import { Link } from "react-router-dom";
import Bouton from "../ui/bouton";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="header">
      <div className="navcontainer">
        <header className="nav" id="nav">

          <Link to="/" className="nav__logo">
            <span className="nav__logo-text">Nolhan</span>
            <span className="nav__logo-accent">Dev</span>
            <span className="nav__logo-text">.</span>
          </Link>

          <button
            type="button"
            className={`nav__burger ${isMenuOpen ? 'nav__burger--open' : ''}`}
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav__menu ${isMenuOpen ? 'nav__menu--open' : ''}`} id="nav-menu">
            <div className="nav__menu-inner">
              <Link to="/" className="nav__link" onClick={closeMenu}>Formulaire</Link>
              <Link to="/apercu" className="nav__link" onClick={closeMenu}>Aperçu</Link>
              <div className="nav__menu-actions">
                <Bouton variant="secondary" className="nav__btn" as="a" href="https://www.nolhandev.fr" target="_blank" rel="noopener noreferrer">
                  Retour au site
                </Bouton>
              </div>
            </div>
          </nav>

          <div className="nav__actions">
            <Bouton variant="secondary" as="a" href="https://www.nolhandev.fr" target="_blank" rel="noopener noreferrer">
              Retour au site
            </Bouton>
          </div>

        </header>
      </div>
    </div>
  )
}