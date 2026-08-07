import PageShell from '../../components/PageShell.jsx'
import BigButton from '../../components/BigButton.jsx'

export default function SouvenirsIndex() {
  return (
    <PageShell title="Souvenirs & Dossiers" emoji="🍹">
      <BigButton to="/souvenirs/photos" icon="camera">
        Photos Medusa 2025
      </BigButton>
      <BigButton to="/souvenirs/vlogs" icon="music" color="coral">
        Vlogs
      </BigButton>
      <BigButton to="/souvenirs/defis" icon="trophy">
        Défis
      </BigButton>
      <BigButton to="/souvenirs/citations" icon="chat">
        Citations cultes
      </BigButton>
      <BigButton to="/souvenirs/dictionnaire" icon="book">
        Dictionnaire du Shlago
      </BigButton>
    </PageShell>
  )
}
