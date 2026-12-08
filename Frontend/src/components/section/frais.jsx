import HeaderCard from '../ui/header_card'
import FraisCard from '../ui/frais_card'

export default function Frais() {
    return (
        <div className="container-2" id="frais">
            <div className="frais">
                <HeaderCard icon="4" title="Frais externes" />
                <div className="frais__form">
                    <FraisCard
                        title="Hébergement"
                        temps="1 an"
                        prix={100}
                    />
                    <FraisCard
                        title="Domaine"
                        temps="1 an"
                        prix={10}
                    />
                </div>
            </div>
        </div>
    )
}