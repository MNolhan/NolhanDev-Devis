import HeaderCard from '../ui/header_card'
import Input from '../ui/input'
import Bouton from '../ui/bouton'
import { useState } from 'react'
import TrashIcon from '../icon/close-icon'
import { TAUX_HORAIRE } from '../../constants/tarifs'

export default function Fonctionnalite({fonctionnalites, setFonctionnalites}) {
    const [titre, setTitre] = useState('')
    const [temps, setTemps] = useState('')

    const ajouter = () => {
        console.log("test")
        if (!titre.trim()) {
            console.log("test2")
            return
        }
        const newfonctionnalité = { id: Date.now(), titre, temps: Number(temps) }
        setFonctionnalites([...fonctionnalites, newfonctionnalité])
        setTitre('')
        setTemps('')
    }

    const supprimer = (id) => {
        setFonctionnalites(fonctionnalites.filter((fonctionnalite) => fonctionnalite.id !== id))
    }

    const total = fonctionnalites.reduce((sum, item) => sum + item.temps, 0) * TAUX_HORAIRE;

    return (
        <div className="container-2" id="fonctionnalites">
            <div className="fonctionnalite">
                <HeaderCard icon="3" title="Fonctionnalités" />
                <div className="fonctionnalite__form">
                    <Input label="Fonctionnalité" name="titre" placeholder="Ex. Paiement en ligne" value={titre} onChange={(e) => setTitre(e.target.value)} />
                    <Input label="Temps" name="temps" type="number" placeholder="En heures" value={temps} onChange={(e) => setTemps(e.target.value)} />
                    <div className="fonctionnalite__form-button">
                        <Bouton variant="primary" className="fonctionnalite__btn" type="submit" onClick={ajouter} >Ajouter</Bouton>
                    </div>
                </div>
                <ul className="fonctionnalite__liste">
                    {fonctionnalites.length !== 0 ? (
                        <div className="fonctionnalite__separator"></div>
                    ) : (
                        <p className="fonctionnalite__vide">Aucune fonctionnalité ajoutée.</p>
                    )}
                    {fonctionnalites.map((fonctionnalite) => (
                        <>
                            <li key={fonctionnalite.id} className="fonctionnalite__item">
                                <h2 className="fonctionnalite__item-title">{fonctionnalite.titre}</h2>
                                <div className="fonctionnalite__item-right">
                                    <h3 className="fonctionnalite__item-temps">{fonctionnalite.temps} h</h3>
                                    <button className="fonctionnalite__item-delete" type="button" onClick={() => supprimer(fonctionnalite.id)} aria-label="Supprimer"><TrashIcon /></button>
                                </div>
                            </li>
                            <div className="fonctionnalite__separator"></div>
                        </>
                    ))}
                    {fonctionnalites.length !== 0 && (
                        <div className="fonctionnalite__total">
                            <h2 className="fonctionnalite__total-title">Prix total</h2>
                            <h3 className="fonctionnalite__total-temps">{total} €</h3>
                        </div>
                    )}
                </ul>
            </div>
        </div>
    )
}