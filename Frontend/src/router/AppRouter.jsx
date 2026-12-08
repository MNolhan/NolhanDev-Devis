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

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Title title="Nouveau devis" subtitle="Remplissez les informations ci-dessous pour générer un devis." />
              <InfoClient />
              <Formule />
              <Fonctionnalite />
              <Frais />
              <Intervention />
              <Remise />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
