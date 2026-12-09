import Bouton from '../ui/bouton'

export default function Apercu({
    prenom,
    nom,
    entreprise,
    email,
    telephone,
    objet,
    FormulePrice,
    Temps,
    fonctionnalites,
    herbergement,
    domaine,
    nombre,
    raison,
}) {
    return (
        <div className="container-2" id="apercu">
            <div className="apercu__page">
                
                <header className="apercu__header">
                    <div className="apercu__logo">
                        <span className="apercu__logo-text">Nolhan</span>
                        <span className="apercu__logo-accent">Dev</span>
                        <span className="apercu__logo-text">.</span>
                    </div>
                    <p className="apercu__text">Devis</p>
                </header>
                
                <div className="containerprint">
                    <div className="apercu__content">
                        <div className="apercu__content-emetteur">
                            <h2 className="apercu__content-title">Émetteur</h2>
                            <p className="apercu__content-text">Nom de l'entreprise</p>
                            <p className="apercu__content-text">Adresse de l'entreprise</p>
                        </div>
                        <div className="apercu__content-client">
                            <h2 className="apercu__content-title">Client</h2>
                            <p className="apercu__content-text">{prenom} {nom}</p>
                            <p className="apercu__content-text">{entreprise}</p>
                        </div>
                    </div>
                </div>

            </div>
            <div className="apercu__actions">
                <Bouton variant="primary">Télécharger le devis</Bouton>
            </div>
        </div>
    )
}