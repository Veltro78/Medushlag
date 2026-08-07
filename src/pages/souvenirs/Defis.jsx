import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../../components/PageShell.jsx'
import Card from '../../components/Card.jsx'

// 👉 Défis à points — coche au fur et à mesure, le score total se calcule
// automatiquement (les points négatifs, comme vomir, se soustraient).
const defis = [
  { texte: "Voir un(e) Espagnol(e) faire une branlette à un(e) autre Espagnol(e)", points: 15 },
  { texte: 'Servir un Grec derrière le bar', points: 7 },
  { texte: "Trouver le sosie de quelqu'un (noté /10 par tout le monde, +6 bonus si la moyenne dépasse 3)", points: 6 },
  { texte: "Faire un bus à quelqu'un", points: 1 },
  { texte: 'Tester une nouvelle drogue', points: 4 },
  { texte: 'Coucher avec quelqu\'un dans sa tente (+10 si c\'est la tente de quelqu\'un d\'autre)', points: 6 },
  { texte: 'Prendre une douche tout(e) nu(e)', points: 7 },
  { texte: 'Pécho quelqu\'un sur la mainstage', points: 4 },
  { texte: 'Un café-alcool au réveil (par tasse)', points: 2 },
  { texte: 'Vomir', points: -3 },
  { texte: 'Faire la bise à Sarah Landry', points: 20 },
  { texte: 'Quelqu\'un termine une bouteille entière', points: 2 },
  { texte: 'Ramener quelqu\'un au camp (+2 bonus si ça devient sérieux)', points: 2 },
  { texte: 'Créer une chenille de 10 personnes minimum', points: 3 },
  { texte: "Monter la tente de quelqu'un d'autre", points: 1 },
  { texte: 'Passer au stand Réduction des Risques', points: 10 },
  { texte: 'Un cul sec (max 5 comptabilisés)', points: 1 },
  { texte: 'Ramener un banc de la tente blanche jusqu\'au camp', points: 7 },
  { texte: 'Dormir ailleurs que dans son propre camp', points: 3 },
  { texte: "Pécho quelqu'un qui n'est ni français(e) ni espagnol(e)", points: 5 },
  { texte: 'Participer à la parade', points: 1 },
  { texte: 'Prendre une douche totalement habillé(e)', points: 1 },
  { texte: 'Ramener un(e) Français(e) au camp', points: 1 },
  { texte: 'Selfie avec un membre du staff', points: 1 },
  { texte: 'Selfie avec un artiste présent au festival', points: 8 },
  { texte: 'Faire une soirée entière sans aucune drogue dure', points: 10 },
  { texte: 'Courir tout(e) nu(e)', points: 1 },
  { texte: "Convaincre Gob que ses potes ont pris un truc qu'ils ont pas pris", points: 5 },
  { texte: "Tenir une conversation sérieuse avec Mathieu sans qu'il reparte sur un vieux débat", points: 5 },
  { texte: "Retrouver Ryfu et l'Espagnole 2h après l'avoir perdu de vue", points: 5 },
  { texte: 'Faire dormir Baby Shlagos avant minuit (mission quasi impossible)', points: 5 },
  { texte: "Survivre à un kick d'Angerfist sans réveiller Baby Shlagos d'angoisse", points: 5 }
]

const STORAGE_KEY = 'shlagos-defis-v2'

export default function Defis() {
  const [done, setDone] = useState({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setDone(JSON.parse(saved))
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done))
    } catch {
      // ignore
    }
  }, [done])

  const total = defis.reduce((sum, d, i) => (done[i] ? sum + d.points : sum), 0)

  return (
    <PageShell title="Défis" emoji="🏆">
      <Card className="flex items-center justify-between">
        <span className="font-display font-bold text-sm">Score total</span>
        <span className="font-display font-extrabold text-xl">{total} pts</span>
      </Card>

      {defis.map((d, i) => {
        const isDone = !!done[i]
        return (
          <motion.button
            key={i}
            whileTap={{ scale: 0.98 }}
            onClick={() => setDone((s) => ({ ...s, [i]: !s[i] }))}
            className={`glass-card rounded-3xl p-4 text-left flex items-center gap-3 ${
              isDone ? 'bg-white/25' : ''
            }`}
          >
            <span className="text-xl shrink-0" aria-hidden="true">{isDone ? '✅' : '⬜️'}</span>
            <span className={`text-sm flex-1 ${isDone ? 'line-through text-white/60' : 'text-white/95'}`}>
              {d.texte}
            </span>
            <span
              className={`font-display font-bold text-sm shrink-0 ${
                d.points < 0 ? 'text-coral-300' : 'text-sun-300'
              }`}
            >
              {d.points > 0 ? '+' : ''}{d.points}
            </span>
          </motion.button>
        )
      })}
    </PageShell>
  )
}
