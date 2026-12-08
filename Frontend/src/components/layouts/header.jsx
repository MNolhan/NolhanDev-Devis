export default function Header() {
  return (
    <div className="header">
      <div className="navcontainer">
        <header className="nav" id="nav">
          <a href="#home" className="nav__logo">
            <span className="nav__logo-text">Nolhan</span>
            <span className="nav__logo-accent">Dev</span>
            <span className="nav__logo-text">. Devis</span>
          </a>

          <nav className="nav__menu" id="nav-menu">
            <div className="nav__menu-inner">
              <a href="#Client" className="nav__link">Client</a>
              <a href="#Formule" className="nav__link">Formule</a>
              <a href="#Fonctionnalités" className="nav__link">Fonctionnalités</a>
              <a href="#Frais" className="nav__link">Frais</a>
              <a href="#Interventions" className="nav__link">Interventions</a>
              <a href="#Récapitulatif" className="nav__link">Récapitulatif</a>
            </div>
          </nav>
        </header>
      </div>
    </div>
  )
}