import HeaderCard from "../ui/header_card";
import InterventionCard from "../ui/intervention_card";

export default function Intervention(){
    return(
        <div className="container-2" id="interventions">
            <div className="intervention">
                <HeaderCard icon="5" title="Intervention ultérieures" />
                <div className="intervention__form">
                    <InterventionCard title="Très légère" description="Couleur, texte, image, lien" prix="30 €" />
                    <InterventionCard title="Légère" description="Modifier une section" prix="60 €" />
                    <InterventionCard title="Moyenne" description="Ajouter une page" prix="150 €" />
                    <InterventionCard title="Importante" description="Nouvelle fonctionnalité" prix="dès 400 €" />
                    <InterventionCard title="Refonte complète" description="Nouveau design" prix="dès 800 €" />
                    <InterventionCard title="Forfait mensuel" description="Mises à jour, sauvegardes" prix="30 € / mois" />
                </div>
            </div>
        </div>
    );
}