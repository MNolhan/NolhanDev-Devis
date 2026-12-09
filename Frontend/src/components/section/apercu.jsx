import { useRef } from 'react'
import Bouton from '../ui/bouton'
import html2pdf from 'html2pdf.js'

export default function Apercu({
    prenom,
    nom,
    entreprise,
    email,
    telephone,
    objet,
    FormulePrice,
    Temps,
    Titre,
    fonctionnalites,
    herbergement,
    domaine,
    nombre, //? Remise
    raison,
}) {
    const DevisRef = useRef(null);

    const DatePlus30 = new Date();
    DatePlus30.setDate(DatePlus30.getDate() + 30);

    const totalFonctionnalites = fonctionnalites.reduce((acc, fonctionnalite) => acc + (fonctionnalite.temps * 35), 0);
    const totalFrais = herbergement + domaine;
    const totalHT = FormulePrice + totalFonctionnalites - nombre;

    const acompte = Math.round(totalHT * 0.3)
    const solde = totalHT - acompte

    const telecharger = () => {
        html2pdf()
            .set({
                margin: 0,
                filename: `Devis - ${prenom} ${nom} - ${entreprise}.pdf`,
                html2canvas: { scale: 2, scrollY: 0 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            })
            .from(DevisRef.current)
            .save()
    }

    const imprimer = () => {
        document.title = `Devis - ${prenom} ${nom} - ${entreprise}`
        window.print()
    }

    return (
        <div className="container-2" id="apercu">
            <div className="apercu__page" ref={DevisRef}>
                
                <header className="apercu__header">
                    <div className="apercu__logo">
                        <span className="apercu__logo-text">Nolhan</span>
                        <span className="apercu__logo-accent">Dev</span>
                        <span className="apercu__logo-text">.</span>
                    </div>
                    <p className="apercu__text">Devis</p>
                </header>
                
                <div className="containerprint">

                    <div className="apercu__info">
                        <div className="apercu__info-emetteur">
                            <h2 className="apercu__info-title">Émetteur</h2>
                            <p className="apercu__info-text">Nolhan Marteau</p>
                            <p className="apercu__info-text">NolhanDev</p>
                            <p className="apercu__info-text">contact@nolhandev.fr</p>
                            <p className="apercu__info-text">SIRET : 123 456 789 00012</p>
                        </div>
                        <div className="apercu__info-client">
                            <h2 className="apercu__info-title">Client</h2>
                            <p className="apercu__info-text">{prenom} {nom}</p>
                            <p className="apercu__info-text">{entreprise}</p>
                            <p className="apercu__info-text">{email}</p>
                            <p className="apercu__info-text">{telephone}</p>
                        </div>
                    </div>

                    <div className="apercu__objet">
                        <p className="apercu__objet-text">Objet : {objet}</p>
                        <p className="apercu__objet-date">Date : {DatePlus30.toLocaleDateString()}</p>
                    </div>

                    <div className="apercu__tab">
                        <div className="apercu__tab-header">
                            <p className="apercu__tab-header-text">Prestation</p>
                            <p className="apercu__tab-header-text apercu__tab-header-text--mid">Détail</p>
                            <p className="apercu__tab-header-text apercu__tab-header-text--last">Total HT</p>
                        </div>
                        <div className="apercu__tab-body">
                            <div className="apercu__tab-item">
                                <p className="apercu__tab-item-text">{Titre}</p>
                                <p className="apercu__tab-item-text apercu__tab-item-text--mid">{Temps}</p>
                                <p className="apercu__tab-item-text apercu__tab-item-text--last">{FormulePrice} €</p>
                            </div>
                            <div className="apercu__tab-item-separator"></div>
                            {fonctionnalites.map((fonctionnalite) => (
                                <>
                                    <div key={fonctionnalite.id} className="apercu__tab-item">
                                        <p className="apercu__tab-item-text">{fonctionnalite.titre}</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--mid">{fonctionnalite.temps} h</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--last">{fonctionnalite.temps * 35} €</p>
                                    </div>
                                    <div className="apercu__tab-item-separator"></div>
                                </>
                            ))}
                            { herbergement > 0 && (
                                <>
                                    <div className="apercu__tab-item">
                                        <p className="apercu__tab-item-text">Hébergement</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--mid">1 an</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--last">{herbergement} €</p>
                                    </div>
                                    <div className="apercu__tab-item-separator"></div>
                                </>
                            )}
                            { domaine > 0 && (
                                <>
                                    <div className="apercu__tab-item">
                                        <p className="apercu__tab-item-text">Domaine</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--mid">1 an</p>
                                        <p className="apercu__tab-item-text apercu__tab-item-text--last">{domaine} €</p>
                                    </div>
                                    <div className="apercu__tab-item-separator"></div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="apercu__total">
                        <div className="apercu__total-left">
                            <p className="apercu__total-left-text">TVA non applicable, article 293 B du CGI</p>
                            <p className="apercu__total-left-title">conditions</p>
                            <p className="apercu__total-left-text">
                                Acompte de 30 % à la signature, solde à la livraison. 
                                Paiement par virement sous 15 jours. Deux séries de modifications 
                                incluses après la maquette, au-delà facturation au temps passé. 
                                Nom de domaine et hébergement au nom du client. Le site devient 
                                la propriété du client après paiement complet. Retard de paiement 
                                : pénalités à 3 fois le taux d'intérêt légal et indemnité forfaitaire 
                                de 40 € (clients professionnels).
                            </p>
                        </div>
                        <div className="apercu__total-right">
                            <div className="apercu__total-right-item">
                                <p className="apercu__total-right-text">Total HT</p>
                                <p className="apercu__total-right-price">{FormulePrice + totalFonctionnalites} €</p>
                            </div>
                            <div className="apercu__total-right-item">
                                <p className="apercu__total-right-text">Frais Externe</p>
                                <p className="apercu__total-right-price">{totalFrais} €</p>
                            </div>
                            <div className="apercu__total-right-item">
                                <p className="apercu__total-right-text">Remise</p>
                                <p className="apercu__total-right-price">{nombre} %</p>
                            </div>
                            <div className="apercu__total-sum">
                                <p className="apercu__total-sum-text">Net à Payer</p>
                                <p className="apercu__total-sum-price">{totalHT + totalFrais} €</p>
                            </div>
                            <div className="apercu__total-right-item">
                                <p className="apercu__total-right-text">Acompte 30 % à la signature</p>
                                <p className="apercu__total-right-price">{acompte} €</p>
                            </div>
                            <div className="apercu__total-right-item">
                                <p className="apercu__total-right-text">Solde à la livraison</p>
                                <p className="apercu__total-right-price">{solde} €</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="apercu__intervention">
                        <h2 className="apercu__intervention-title">Interventions ultérieures (à titre indicatif, non incluses)</h2>
                        <div className="apercu__intervention-list">
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Très légère</h3>
                                <p className="apercu__intervention-item-text">30 €</p>
                            </div>
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Légère</h3>
                                <p className="apercu__intervention-item-text">60 €</p>
                            </div>
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Moyenne (1 page)</h3>
                                <p className="apercu__intervention-item-text">150 €</p>
                            </div>
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Importante</h3>
                                <p className="apercu__intervention-item-text">dès 400 €</p>
                            </div>
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Refonte complète</h3>
                                <p className="apercu__intervention-item-text">dès 800 €</p>
                            </div>
                            <div className="apercu__intervention-item">
                                <h3 className="apercu__intervention-item-title">Forfait mensuel</h3>
                                <p className="apercu__intervention-item-text">30 € / mois</p>
                            </div>
                        </div>
                    </div>

                    <div className="apercu__footer">
                        <div className="apercu__footer-left">
                            <p className="apercu__footer-left-text">Le prestataire</p>
                            <p className="apercu__footer-left-text apercu__footer-left-text--bold">Nolhan Marteau</p>
                        </div>
                        <div className="apercu__footer-right">
                            <p className="apercu__footer-right-text">Bon pour accord - Signature</p>
                            <div className="apercu__footer-right-signature"></div>
                        </div>
                    </div>

                </div>

            </div>
            <div className="apercu__actions">
                <Bouton variant="primary" onClick={telecharger}>Télécharger le devis</Bouton>
                <Bouton variant="primary" onClick={imprimer}>Imprimer le devis</Bouton>
                <Bouton variant="tertiary" onClick={telecharger}>Envoyer par email</Bouton>
            </div>
        </div>
    )
}