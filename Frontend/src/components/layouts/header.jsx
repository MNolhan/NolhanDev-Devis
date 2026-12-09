import { Link } from "react-router-dom";
import Bouton from "../ui/bouton";

export default function Header() {
  return (
    <div className="header">
      <div className="navcontainer">
        <header className="nav" id="nav">

          <Link to="/" className="nav__logo">
            <span className="nav__logo-text">Nolhan</span>
            <span className="nav__logo-accent">Dev</span>
            <span className="nav__logo-text">.</span>
          </Link>

          <nav className="nav__menu" id="nav-menu">
            <div className="nav__menu-inner">
              <Link to="/" className="nav__link">Formulaire</Link>
              <Link to="/apercu" className="nav__link">Aperçu</Link>
              <Link to="/tarif" className="nav__link">Tarif</Link>
            </div>
          </nav>

          <Bouton variant="secondary" as="a" href="https://www.nolhandev.fr" target="_blank" rel="noopener noreferrer">
            Retour au site
          </Bouton>

        </header>
      </div>
    </div>
  )
}