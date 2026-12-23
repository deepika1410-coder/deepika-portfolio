import { motion } from 'framer-motion'
import photo from './deepika.png'
import { profile } from './data'

const facts = [
  ['Degree', 'B.E. Computer Science and Engineering'],
  ['College', 'Sri Ramakrishna Institute of Technology, Coimbatore'],
  ['Focus', 'AI, Machine Learning and Cybersecurity'],
  ['Graduating', '2029'],
]

export default function ProfileCard() {
  return (
    <div className="stage">
      <motion.aside className="profile" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}>
        <img src={photo} alt={profile.name} width={124} height={159} />
        <h2>{profile.name}</h2>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </motion.aside>
    </div>
  )
}
