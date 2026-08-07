import PageShell from '../components/PageShell.jsx'
import BigButton from '../components/BigButton.jsx'
import Countdown from '../components/Countdown.jsx'

export default function Home() {
  return (
    <PageShell showLogo logoSize="lg">
      <div className="mb-2">
        <Countdown />
      </div>
      <div className="flex flex-col gap-3">
        <BigButton to="/commandement" icon="map" subtitle="Plan, météo, FAQ, réduction des risques">
          Centre de Commandement
        </BigButton>
        <BigButton to="/lineup" icon="headphones" subtitle="Jeudi · Vendredi · Samedi · Dimanche">
          Line-Up
        </BigButton>
        <BigButton to="/shlagos" icon="people" subtitle="Les 6 légendes du groupe">
          Les Shlagos
        </BigButton>
        <BigButton to="/kit" icon="backpack" subtitle="Checklist valise & camping">
          Kit du Shlago
        </BigButton>
        <BigButton to="/souvenirs" icon="camera" subtitle="Photos, défis, citations cultes">
          Souvenirs &amp; Dossiers
        </BigButton>
      </div>
    </PageShell>
  )
}
