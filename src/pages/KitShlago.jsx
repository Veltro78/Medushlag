import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../components/PageShell.jsx'
import Card from '../components/Card.jsx'

const checklistData = {
  '🎉 Essentiels du vrai Shlago': [
    'Dignité (à laisser à la maison)',
    'Bout de taz de secours pour Bengal',
    'Doliprane pour le comedown du lendemain',
    'Électrolytes / boisson isotonique',
    'Playlist hardstyle prête pour Baby Shlagos',
    'Excuse toute prête pour la douane',
    "Une bonne raison d'avoir perdu Ryfu",
    "Un débat tout prêt pour Mathieu",
    "De quoi occuper Gob s'il se retrouve seul 5 minutes",
    'Des reins de fer pour les 5 jours'
  ]
}

const STORAGE_KEY = 'shlagos-checklist-v1'

export default function KitShlago() {
  const [checked, setChecked] = useState({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setChecked(JSON.parse(saved))
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // ignore
    }
  }, [checked])

  const toggle = (key) => setChecked((c) => ({ ...c, [key]: !c[key] }))

  const total = Object.values(checklistData).flat().length
  const done = Object.values(checked).filter(Boolean).length

  return (
    <PageShell title="Kit du Shlago" emoji="🎒">
      <Card className="flex items-center justify-between">
        <span className="font-display font-bold text-sm">Progression</span>
        <span className="font-display font-extrabold text-lg">
          {done}/{total}
        </span>
      </Card>

      {Object.entries(checklistData).map(([category, items]) => (
        <Card key={category} title={category}>
          <div className="flex flex-col gap-2">
            {items.map((item) => {
              const key = `${category}-${item}`
              const isChecked = !!checked[key]
              return (
                <motion.button
                  key={key}
                  onClick={() => toggle(key)}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors ${
                    isChecked ? 'bg-white/25' : 'bg-white/5'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shrink-0 ${
                      isChecked ? 'bg-tropical-400 border-tropical-400' : ''
                    }`}
                  >
                    {isChecked && <span className="text-white text-xs">✓</span>}
                  </span>
                  <span className={isChecked ? 'line-through text-white/60' : 'text-white/95'}>
                    {item}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </Card>
      ))}
    </PageShell>
  )
}
