import PageNotFound from '../components/layouts/pagenotfound'
import Title from '../components/layouts/title'
import Header from '../components/layouts/header'
import InfoClient from '../components/section/infoclient'
import Formule from '../components/section/formule'
import Frais from '../components/section/frais'
import Intervention from '../components/section/intervention'
import Remise from '../components/section/remise'
import Footer from '../components/layouts/footer'
import Fonctionnalite from '../components/section/fonctionnalite'
import Recapitulatif from '../components/section/recapitulatif'
import ScrollWatcher from '../components/ui/scrollwatcher'
import Apercu from '../components/section/apercu'
import ScrollToTop from '../components/ui/scrolltotop'

import { useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'

export default function AppRouter() {
  const navigate = useNavigate()

  //! Client
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [entreprise, setEntreprise] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [objet, setObjet] = useState('')

  //! Formule
  const [Titre, setTitre] = useState('')
  const [FormulePrice, setFormulePrice] = useState(0)
  const [Temps, setTemps] = useState('À définir')
  const totalFormule = FormulePrice

  //! Fonctionnalités
  const [fonctionnalites, setFonctionnalites] = useState([])
  const totalFonctionnalites = fonctionnalites.reduce((sum, item) => sum + item.temps, 0) * 35

  //! Frais externes
  const [herbergement, setHebergement] = useState(0)
  const [domaine, setDomaine] = useState(0)
  const totalFrais = herbergement + domaine

  //! Remise
  const [nombre, setNombre] = useState(0)
  const [raison, setRaison] = useState('')
  const remise = nombre

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/apercu')
  }

  return (
    <>
      <ScrollToTop />
      <ScrollWatcher />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <form id="devis-form" onSubmit={handleSubmit}>
                <Title 
                  title="Nouveau devis" 
                  subtitle="Remplissez les informations ci-dessous pour générer un devis." 
                />
                <InfoClient 
                  prenom={prenom} 
                  setPrenom={setPrenom} 
                  nom={nom} 
                  setNom={setNom} 
                  entreprise={entreprise} 
                  setEntreprise={setEntreprise} 
                  email={email} 
                  setEmail={setEmail} 
                  telephone={telephone} 
                  setTelephone={setTelephone} 
                  objet={objet} 
                  setObjet={setObjet} 
                />
                <Formule 
                  FormulePrice={FormulePrice} 
                  setFormulePrice={setFormulePrice} 
                  Temps={Temps} 
                  setTemps={setTemps} 
                  Titre={Titre} 
                  setTitre={setTitre} 
                />
                <Fonctionnalite 
                  fonctionnalites={fonctionnalites} 
                  setFonctionnalites={setFonctionnalites} 
                />
                <Frais 
                  herbergement={herbergement} 
                  setHebergement={setHebergement} 
                  domaine={domaine} 
                  setDomaine={setDomaine} 
                />
                <Intervention />
                <Remise 
                  nombre={nombre} 
                  setNombre={setNombre} 
                  raison={raison} 
                  setRaison={setRaison} 
                />
                <Recapitulatif 
                  totalFormule={totalFormule} 
                  totalFonctionnalites={totalFonctionnalites} 
                  totalFrais={totalFrais} 
                  remise={remise} 
                  Temps={Temps} />
              </form>
              <Footer />
            </>
          }
        />
        <Route 
          path="/apercu"
          element={
            <>
              <Header />
              <Title 
                title="Aperçu du devis" 
                subtitle="Voici un aperçu du devis généré." 
              />
              <Apercu 
                prenom={prenom} 
                nom={nom} 
                entreprise={entreprise} 
                email={email} 
                telephone={telephone} 
                objet={objet} 
                FormulePrice={FormulePrice} 
                Temps={Temps} 
                Titre={Titre}
                fonctionnalites={fonctionnalites} 
                herbergement={herbergement} 
                domaine={domaine} 
                nombre={nombre} 
                raison={raison} 
              />
              <Footer />
            </>
          }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  )
}
