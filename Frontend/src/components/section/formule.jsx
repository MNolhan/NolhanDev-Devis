import HeaderCard from '../ui/header_card'
import FormuleCard from '../ui/formule_card'
import { FORMULES } from '../../constants/tarifs'

export default function Formule({ FormulePrice, setFormulePrice, Temps, setTemps, Titre, setTitre }) {
    return (
        <div className="container-2" id="formule">
            <div className="formule">
                <HeaderCard icon="2" title="Formule" />
                <div className="formule__form">
                    {FORMULES.map((formule) => (
                        <FormuleCard
                            key={formule.id}
                            temps={formule.temps}
                            titre={formule.titre}
                            description={formule.description}
                            prix={formule.prix}
                            checked={FormulePrice === formule.prix && Temps === formule.temps && Titre === formule.titre}
                            onChange={() => {setFormulePrice(formule.prix), setTemps(formule.temps), setTitre(formule.titre)}}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}