import HeaderCard from '../ui/header_card'
import FraisCard from '../ui/frais_card'

export default function Frais({herbergement, setHebergement, domaine, setDomaine}) {
    return (
        <div className="container-2" id="frais">
            <div className="frais">
                <HeaderCard icon="4" title="Frais externes" />
                <div className="frais__form">
                    <FraisCard
                        title="Hébergement"
                        temps="1 an"
                        prix={100}
                        checked={herbergement === 100}
                        onChange={(e) => setHebergement(e.target.checked ? 100 : 0)}
                    />
                    <FraisCard
                        title="Domaine"
                        temps="1 an"
                        prix={10}
                        checked={domaine === 10}
                        onChange={(e) => setDomaine(e.target.checked ? 10 : 0)}
                    />
                </div>
            </div>
        </div>
    )
}