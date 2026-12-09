import HeaderCard from "../ui/header_card";
import InterventionCard from "../ui/intervention_card";

export default function Intervention(){
    return(
        <div className="container-2" id="interventions">
            <div className="intervention">
                <HeaderCard icon="5" title="Intervention ultérieures" />
                <div className="intervention__form">
                    <InterventionCard title="Très légère" description="ex. Couleur, texte, image, lien" prix="5 - 30 €" />
                    <InterventionCard title="Légère" description="ex. Modifier une section" prix="31 - 60 €" />
                    <InterventionCard title="Moyenne" description="ex. Ajouter une page" prix="61 - 150 €" />
                    <InterventionCard title="Importante" description="ex. Nouvelle fonctionnalité" prix="dès 400 €" />
                    <InterventionCard title="Refonte complète" description="ex. Nouveau design" prix="dès 800 €" />
                    <InterventionCard title="Forfait mensuel" description="ex. Mises à jour, sauvegardes" prix="30 € / mois" />
                    <InterventionCard title="Site en panne" description="Remise en ligne si le site ne fonctionne plus" prix="Gratuit" />
                </div>
            </div>
        </div>
    );
}