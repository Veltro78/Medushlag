import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageShell from '../../components/PageShell.jsx'
import BigButton from '../../components/BigButton.jsx'
import { shlagos } from '../../data/shlagos.js'

const colorClasses = {
  turquoise: 'from-turquoise-400 to-turquoise-600',
  sun: 'from-sun-400 to-sun-600',
  coral: 'from-coral-400 to-coral-600',
  tropical: 'from-tropical-400 to-tropical-600',
  pool: 'from-pool-400 to-pool-600'
}

export default function ShlagosIndex() {
  return (
    <PageShell title="Les Shlagos" emoji="👥">
      <BigButton to="/shlagos/classement" icon="trophy" color="coral" subtitle="Le classement évolue avec le festival">
        Classement des Shlagos
      </BigButton>

      <div className="grid grid-cols-2 gap-3 mt-1">
        {shlagos.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link
              to={`/shlagos/${s.id}`}
              className="glass-card rounded-3xl p-4 flex flex-col items-center gap-2 text-center active:scale-95 transition-transform"
            >
              {s.photo ? (
                <img
                  src={s.photo}
                  alt={s.prenom}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white/40 shadow-lg"
                />
              ) : (
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-b ${colorClasses[s.couleur]} flex items-center justify-center text-2xl font-display font-extrabold text-white border-2 border-white/40 shadow-lg`}
                >
                  {s.prenom.charAt(0)}
                </div>
              )}
              <span className="font-display font-bold text-white text-sm leading-tight">
                {s.prenom}
              </span>
              <span className="text-white/75 text-[11px] leading-tight">{s.titre}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </PageShell>
  )
}
