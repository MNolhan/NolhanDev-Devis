import HeaderCard from '../ui/header_card'
import FormuleCard from '../ui/formule_card'

export default function Formule() {
    return (
        <div className="container-2" id="formule">
            <div className="formule">
                <HeaderCard icon="2" title="Formule" />
                <div className="formule__form">
                    <FormuleCard
                        temps="1 à 2 sem."
                        titre="Vitrine Essentiel"
                        description="Maximum 3 pages · design sur mesure, adapté mobile, formulaire de contact, référencement de base, HTTPS."
                        prix={600}
                    />
                    <FormuleCard
                        temps="2 à 3 sem."
                        titre="Vitrine Standard"
                        description="Maximum 6 pages · tout l'Essentiel + galerie, carte, réseaux sociaux, performances."
                        prix={1000}
                    />
                    <FormuleCard
                        temps="4 à 8 sem."
                        titre="Full-stack (socle)"
                        description="Base de données, espace admin, comptes utilisateurs, sécurité renforcée."
                        prix={2500}
                    />
                </div>
            </div>
        </div>
    )
}