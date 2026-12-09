import HeaderCard from '../ui/header_card'
import FormuleCard from '../ui/formule_card'

export default function Formule({ FormulePrice, setFormulePrice, Temps, setTemps, Titre, setTitre }) {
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
                        checked={FormulePrice === 600 && Temps === "1 à 2 sem." && Titre === "Vitrine Essentiel"}
                        onChange={() => {setFormulePrice(600), setTemps("1 à 2 sem."), setTitre("Vitrine Essentiel")}}
                    />
                    <FormuleCard
                        temps="2 à 3 sem."
                        titre="Vitrine Standard"
                        description="Maximum 6 pages · tout l'Essentiel + galerie, carte, réseaux sociaux, performances."
                        prix={1000}
                        checked={FormulePrice === 1000 && Temps === "2 à 3 sem." && Titre === "Vitrine Standard"}
                        onChange={() => {setFormulePrice(1000), setTemps("2 à 3 sem."), setTitre("Vitrine Standard")}}
                    />
                    <FormuleCard
                        temps="4 à 8 sem."
                        titre="Full-stack (socle)"
                        description="Base de données, espace admin, comptes utilisateurs, sécurité renforcée."
                        prix={2500}
                        checked={FormulePrice === 2500 && Temps === "4 à 8 sem." && Titre === "Full-stack (socle)"}
                        onChange={() => {setFormulePrice(2500), setTemps("4 à 8 sem."), setTitre("Full-stack (socle)")}}
                    />
                </div>
            </div>
        </div>
    )
}