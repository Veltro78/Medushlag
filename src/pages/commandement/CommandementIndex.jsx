import PageShell from '../../components/PageShell.jsx'
import BigButton from '../../components/BigButton.jsx'

export default function CommandementIndex() {
  return (
    <PageShell title="Centre de Commandement" emoji="🗺️">
      <BigButton to="/commandement/plan" icon="map">
        Plan du Festival
      </BigButton>
      <BigButton to="/commandement/meteo" icon="☀️">
        Météo
      </BigButton>
      <BigButton to="/commandement/faq" icon="question">
        FAQ Medusa
      </BigButton>
      <BigButton to="/commandement/risques" icon="firstaid">
        Réduction des risques
      </BigButton>
    </PageShell>
  )
}
