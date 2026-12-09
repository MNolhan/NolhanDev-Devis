import HeaderCard from '../ui/header_card'
import FraisCard from '../ui/frais_card'
import { HERBERGEMENT, DOMAINE } from '../../constants/tarifs'

export default function Frais({herbergement, setHebergement, domaine, setDomaine}) {
    return (
        <div className="container-2" id="frais">
            <div className="frais">
                <HeaderCard icon="4" title="Frais externes" />
                <div className="frais__form">
                    <FraisCard
                        title="Hébergement"
                        temps="1 an"
                        prix={HERBERGEMENT}
                        checked={herbergement === HERBERGEMENT}
                        onChange={(e) => setHebergement(e.target.checked ? HERBERGEMENT : 0)}
                    />
                    <FraisCard
                        title="Domaine"
                        temps="1 an"
                        prix={DOMAINE}
                        checked={domaine === DOMAINE}
                        onChange={(e) => setDomaine(e.target.checked ? DOMAINE : 0)}
                    />
                </div>
            </div>
        </div>
    )
}