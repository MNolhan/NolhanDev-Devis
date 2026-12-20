import Input from '../ui/input'
import HeaderCard from '../ui/header_card'
import Loader from '../ui/loader'

export default function InfoClient({
    prenom,
    setPrenom,
    nom,
    setNom,
    entreprise,
    setEntreprise,
    email,
    setEmail,
    telephone,
    setTelephone,
    objet,
    setObjet,
}) {
    return (
        <>
            <Loader />
            <div className="container-2 container-2--first" id="client">
                <div className="infoclient">
                    <HeaderCard icon="1" title="Client" />
                    <div className="infoclient__form">
                        <Input label="Prénom" name="prenom" placeholder="Prénom du client" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                        <Input label="Nom" name="nom" placeholder="Nom du client" value={nom} onChange={(e) => setNom(e.target.value)} required />
                        <Input label="Entreprise" name="entreprise" placeholder="Nom de l'entreprise" value={entreprise} onChange={(e) => setEntreprise(e.target.value)} required />
                        <Input label="E-mail" name="email" type="email" placeholder="adresse@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <Input label="Téléphone" name="telephone" type="tel" placeholder="06 00 00 00 00" value={telephone} onChange={(e) => setTelephone(e.target.value)} required />
                        <Input label="Objet du devis" name="objet" placeholder="Ex. création du site internet de l'entreprise" value={objet} onChange={(e) => setObjet(e.target.value)} required />           
                    </div>
                </div>
            </div>
        </>
    )
}
                