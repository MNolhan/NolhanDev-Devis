import { BrowserRouter, Routes, Route } from 'react-router-dom'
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
import Loader from '../components/ui/loader'

import { useState } from 'react'

export default function AppRouter() {

  //! Formule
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

  return (
    <BrowserRouter>
      <ScrollWatcher />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Loader />
              <Header />
              <Title title="Nouveau devis" subtitle="Remplissez les informations ci-dessous pour générer un devis." />
              <InfoClient />
              <Formule FormulePrice={FormulePrice} setFormulePrice={setFormulePrice} Temps={Temps} setTemps={setTemps} />
              <Fonctionnalite fonctionnalites={fonctionnalites} setFonctionnalites={setFonctionnalites} />
              <Frais herbergement={herbergement} setHebergement={setHebergement} domaine={domaine} setDomaine={setDomaine} />
              <Intervention />
              <Remise nombre={nombre} setNombre={setNombre} raison={raison} setRaison={setRaison} />
              <Recapitulatif totalFormule={totalFormule} totalFonctionnalites={totalFonctionnalites} totalFrais={totalFrais} remise={remise} Temps={Temps} />
              <Footer />
            </>
          }
        />
        <Route 
          path="/apercu"
          element={
            <>
              <Loader />
              <Header />
              <Title title="Aperçu du devis" subtitle="Voici un aperçu du devis généré." />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
