import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AppBackground from './components/AppBackground.jsx'

import Splash from './pages/Splash.jsx'
import Home from './pages/Home.jsx'

import CommandementIndex from './pages/commandement/CommandementIndex.jsx'
import PlanFestival from './pages/commandement/PlanFestival.jsx'
import Meteo from './pages/commandement/Meteo.jsx'
import Faq from './pages/commandement/Faq.jsx'
import ReductionRisques from './pages/commandement/ReductionRisques.jsx'

import LineupIndex from './pages/lineup/LineupIndex.jsx'
import LineupDay from './pages/lineup/LineupDay.jsx'

import ShlagosIndex from './pages/shlagos/ShlagosIndex.jsx'
import ShlagoProfile from './pages/shlagos/ShlagoProfile.jsx'
import Classement from './pages/shlagos/Classement.jsx'

import KitShlago from './pages/KitShlago.jsx'

import SouvenirsIndex from './pages/souvenirs/SouvenirsIndex.jsx'
import Photos from './pages/souvenirs/Photos.jsx'
import Vlogs from './pages/souvenirs/Vlogs.jsx'
import Defis from './pages/souvenirs/Defis.jsx'
import Citations from './pages/souvenirs/Citations.jsx'
import Dictionnaire from './pages/souvenirs/Dictionnaire.jsx'

import NotFound from './pages/NotFound.jsx'

export default function App() {
  const location = useLocation()

  return (
    <>
      <AppBackground />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Splash />} />
          <Route path="/accueil" element={<Home />} />

          <Route path="/commandement" element={<CommandementIndex />} />
          <Route path="/commandement/plan" element={<PlanFestival />} />
          <Route path="/commandement/meteo" element={<Meteo />} />
          <Route path="/commandement/faq" element={<Faq />} />
          <Route path="/commandement/risques" element={<ReductionRisques />} />

          <Route path="/lineup" element={<LineupIndex />} />
          <Route path="/lineup/:jourId" element={<LineupDay />} />

          <Route path="/shlagos" element={<ShlagosIndex />} />
          <Route path="/shlagos/classement" element={<Classement />} />
          <Route path="/shlagos/:id" element={<ShlagoProfile />} />

          <Route path="/kit" element={<KitShlago />} />

          <Route path="/souvenirs" element={<SouvenirsIndex />} />
          <Route path="/souvenirs/photos" element={<Photos />} />
          <Route path="/souvenirs/vlogs" element={<Vlogs />} />
          <Route path="/souvenirs/defis" element={<Defis />} />
          <Route path="/souvenirs/citations" element={<Citations />} />
          <Route path="/souvenirs/dictionnaire" element={<Dictionnaire />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
