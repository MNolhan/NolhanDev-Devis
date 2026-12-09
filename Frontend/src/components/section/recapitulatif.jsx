import Bouton from "../ui/bouton";
import { Link } from "react-router-dom";
import { ACOMPTE } from "../../constants/tarifs";

export default function Recapitulatif({ totalFormule, totalFonctionnalites, totalFrais, remise, Temps }) {

    //! Total
    const total = Math.round((totalFormule + totalFonctionnalites + totalFrais) * (1 - remise / 100))

    //! Acompte
    const acompte = Math.round(total * ACOMPTE)

    //! Solde à la livraison
    const solde = total - acompte

    return (
        <div className="container-2" id="recapitulatif">
            <div className="recapitulatif">
                <h2 className="recapitulatif__title">Récapitulatif</h2>
                <div className="recapitulatif__details">
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Formule</p>
                        <p className="recapitulatif__value">{totalFormule} €</p>
                    </div>
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Fonctionnalités</p>
                        <p className="recapitulatif__value">{totalFonctionnalites} €</p>
                    </div>
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Frais externes</p>
                        <p className="recapitulatif__value">{totalFrais} €</p>
                    </div>
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Remise</p>
                        <p className="recapitulatif__value recapitulatif__value--discount">{remise} % soit ~ {Math.round((totalFormule + totalFonctionnalites + totalFrais)) * (remise / 100)} €</p>
                    </div>
                    <div className="recapitulatif__separator"></div>
                    <div className="recapitulatif__item recapitulatif__item--total">
                        <p className="recapitulatif__label">Total (sans la remise)</p>
                        <p className="recapitulatif__value">{totalFormule + totalFonctionnalites + totalFrais} €</p>
                    </div>
                    <div className="recapitulatif__item recapitulatif__item--total">
                        <p className="recapitulatif__label">Net à payer</p>
                        <p className="recapitulatif__value">{total} €</p>
                    </div>
                </div>
                <div className="recapitulatif__modalities">
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Acompte 30 %</p>
                        <p className="recapitulatif__value">{acompte} €</p>
                    </div>
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Solde à la livraison</p>
                        <p className="recapitulatif__value">{solde} €</p>
                    </div>
                    <div className="recapitulatif__item">
                        <p className="recapitulatif__label">Délai estimé</p>
                        <p className="recapitulatif__value">{Temps}</p>
                    </div>
                </div>
                <div className="recapitulatif__actions">
                    <Bouton variant="primary" as={Link} to="/apercu">Générer le devis</Bouton>
                    <Bouton variant="secondary">Enregistrer le devis</Bouton>
                </div>
            </div>
        </div>
    )
}