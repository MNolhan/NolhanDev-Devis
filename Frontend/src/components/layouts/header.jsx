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
              <a href="#client" className="nav__link">Client</a>
              <a href="#formule" className="nav__link">Formule</a>
              <a href="#fonctionnalites" className="nav__link">Fonctionnalités</a>
              <a href="#frais" className="nav__link">Frais</a>
              <a href="#interventions" className="nav__link">Interventions</a>
              <a href="#recapitulatif" className="nav__link">Récapitulatif</a>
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