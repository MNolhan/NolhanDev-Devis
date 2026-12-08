import Input from '../ui/input'
import HeaderCard from '../ui/header_card'

export default function InfoClient() {
    return (
        <div className="container-2" id="client">
            <div className="infoclient">
                <HeaderCard icon="1" title="Client" />
                <div className="infoclient__form">
                    <Input label="Prénom" name="prenom" placeholder="Prénom du client" />
                    <Input label="Nom" name="nom" placeholder="Nom du client" />
                    <Input label="Entreprise" name="entreprise" placeholder="Nom de l'entreprise" />
                    <Input label="E-mail" name="email" type="email" placeholder="adresse@entreprise.fr" />
                    <Input label="Téléphone" name="telephone" type="tel" placeholder="06 00 00 00 00" />
                    <Input label="Objet du devis" name="objet" placeholder="Ex. création du site internet de l'entreprise" />           
                </div>
            </div>
        </div>
    )
}
                