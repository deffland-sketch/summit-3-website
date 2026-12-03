import { motion } from 'framer-motion'

/*
 * Every Experience Builds Toward Our Outcomes, embedded in the Made Precise section.
 * One menu of learning experiences, each mapped to the four graduate-level outcomes
 * it builds most and to where it can happen, matching slide 12 of the Strategy and
 * 3-Year Priorities source of truth deck (Dec 2026). Experiences are not sorted
 * under a part of the foundation, so the table uses neutral accents. A table from
 * md up; stacked cards on small screens so nothing scrolls sideways.
 */

const OUTCOMES = ['Knowledge', 'Skills', 'Habits', 'Viable Pathway']

const experiences = [
  { name: 'Direct instruction', builds: ['Knowledge', 'Skills'], where: 'School, college campuses, expert workshops' },
  { name: 'Practice and feedback', builds: ['Knowledge', 'Skills', 'Habits'], where: 'School, tutoring sessions, libraries' },
  { name: 'Discussion and dialogue', builds: ['Knowledge', 'Skills'], where: 'School, college courses, museums, community forums' },
  { name: 'Independent work and creation', builds: ['Knowledge', 'Skills', 'Habits'], where: 'School, libraries, makerspaces, home' },
  { name: 'Presentation and performance', builds: ['Skills', 'Viable Pathway'], where: 'School, workplaces, community events, competitions' },
  { name: 'Reflection and goal setting', builds: ['Habits', 'Viable Pathway'], where: 'With a mentor, at school, at home, anywhere' },
  { name: 'Real-world experience', builds: ['Skills', 'Habits', 'Viable Pathway'], where: 'Workplaces, college campuses, hospitals and labs, community organizations' },
  { name: 'Well-being and community', builds: ['Habits'], where: 'School, teams and clubs, community centers, parks' },
]

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 mx-auto" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LearningExperiences() {
  return (
    <div className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="mb-8 max-w-3xl"
      >
        <h3 className="text-xl md:text-2xl font-bold text-indigo mb-3">Every Experience Builds Toward Our Outcomes</h3>
        <p className="text-base md:text-lg text-black/80 leading-relaxed">
          The foundation guarantees every student these learning experiences, in the mix each
          student needs that week. Each one builds our outcomes, and each can happen at school or
          beyond its walls.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4 }}
      >
        {/* Table, md and up */}
        <table className="hidden md:table w-full bg-white rounded-xl overflow-hidden border border-black/8 text-sm">
          <caption className="sr-only">
            Learning experiences, the outcomes each builds most, and where each can happen
          </caption>
          <thead className="bg-indigo text-white">
            <tr>
              <th scope="col" className="text-left font-bold px-4 py-3">Learning experience</th>
              {OUTCOMES.map((o) => (
                <th key={o} scope="col" className="font-bold px-2 py-3 text-center w-[11%]">{o}</th>
              ))}
              <th scope="col" className="text-left font-bold px-4 py-3">Where it can happen</th>
            </tr>
          </thead>
          <tbody>
            {experiences.map((x, i) => (
              <tr key={x.name} className={i % 2 ? 'bg-mint' : 'bg-white'}>
                <th scope="row" className="text-left font-bold text-indigo px-4 py-3">{x.name}</th>
                {OUTCOMES.map((o) => {
                  const yes = x.builds.includes(o)
                  return (
                    <td key={o} className="px-2 py-3 text-center text-black/80">
                      {yes ? <Check /> : null}
                      <span className="sr-only">{yes ? 'Builds' : 'Not a main focus'}</span>
                    </td>
                  )
                })}
                <td className="px-4 py-3 text-black/75">{x.where}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Cards, small screens */}
        <ul className="md:hidden space-y-3">
          {experiences.map((x) => (
            <li key={x.name} className="bg-white rounded-xl border border-black/8 p-4">
              <p className="font-bold text-indigo leading-snug">{x.name}</p>
              <p className="text-sm text-black/75 mt-2">
                <span className="font-bold text-black/80">Builds:</span> {x.builds.join(', ')}
              </p>
              <p className="text-sm text-black/75 mt-1">
                <span className="font-bold text-black/80">Where:</span> {x.where}
              </p>
            </li>
          ))}
        </ul>

        <p className="text-sm text-black/65 mt-4">
          Checks show the outcomes each experience builds most. Learning science behind each
          experience is on the{' '}
          <a href="/how-it-works/#learning-science" className="font-bold text-indigo underline underline-offset-2 hover:text-indigo/80">
            How It Works page
          </a>
          .
        </p>
      </motion.div>
    </div>
  )
}
