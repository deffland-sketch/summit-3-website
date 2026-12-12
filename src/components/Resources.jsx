import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/*
 * How We Organize Our Resources (nav "Resources"): the third of the three things a school
 * is (SchoolIs.jsx, slide 5 of the source of truth deck). Time, people, and technology,
 * in Cady's slide 14 contrasts and Hub script, then how time flexes by day, week and year,
 * and the Sierra "Live now" line. Moved out of NextStep.jsx on Dec 11, 2026, so the page
 * runs young people, outcomes, resources before a school that adapts to every student.
 * The levers use neutral accents.
 */

const levers = [
  {
    name: 'Time',
    body: 'We organize time around students. Students learn together when that’s what they need and on their own when that’s what they need, and the schedule becomes an output of student needs, rather than a constraint those needs must fit inside.',
  },
  {
    name: 'People',
    body: 'We organize adult expertise around student needs: the specialized expertise and relationships each student needs, drawing on adults throughout our schools and communities. Roles are flexible enough for educators to specialize in certain capacities, so each student works with the right adult at the right time.',
    link: { href: '/how-it-works/#educators', label: 'How educator roles work' },
  },
  {
    name: 'Technology',
    body: 'Technology becomes the infrastructure that helps us understand each student’s needs, connect them with the right learning experiences, and create more time for meaningful human-to-human learning. Technology recommends. People decide.',
    link: { href: '/how-it-works/#technology', label: 'How the technology works' },
  },
]

const timescales = [
  {
    name: 'Day',
    body: 'Small adjustments overnight from the day’s evidence: a lesson added, a group reshuffled, a student invited to a workshop her data says she is ready for.',
  },
  {
    name: 'Week',
    body: 'Each student’s week is built from goal-setting, progress, and which educators and spaces are open. Student and mentor look it over and confirm it.',
  },
  {
    name: 'Year',
    body: 'Stretches of the year built around one experience, with academic work pausing and resuming around it: an internship, then a math intensive.',
  },
]

export default function Resources() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-white"
      ref={ref}
      id="resources"
      aria-labelledby="resources-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="resources-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            How We Organize Our Resources
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            To help every student reach those outcomes, we organize time, people, and technology
            differently.
          </p>
        </motion.div>

        {/* The three levers */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid md:grid-cols-3 gap-5 mb-16"
        >
          {levers.map((l) => (
            <li key={l.name} className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/20 p-6 flex flex-col">
              <h3 className="text-xl font-bold text-indigo mb-2">{l.name}</h3>
              <p className="text-sm md:text-base text-black/70 leading-relaxed">{l.body}</p>
              {l.link && (
                <a
                  href={l.link.href}
                  className="mt-auto pt-4 text-sm font-bold text-indigo underline underline-offset-2 hover:text-indigo/80"
                >
                  {l.link.label}
                </a>
              )}
            </li>
          ))}
        </motion.ul>

        {/* How time flexes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-3">
            Time Flexes by Day, by Week, and Across the Year
          </h3>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-6 max-w-3xl">
            Time flexes around each student, so they get different amounts of what they need, when
            they need it.
          </p>
          <ul className="grid md:grid-cols-3 gap-5">
            {timescales.map((t) => (
              <li key={t.name} className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/20 p-6">
                <h4 className="text-lg font-bold text-indigo mb-2">{t.name}</h4>
                <p className="text-sm md:text-base text-black/70 leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm md:text-base text-black/75 leading-relaxed mt-5 max-w-3xl">
            <span className="font-bold text-indigo">Live now:</span> Summit Sierra in Seattle is
            building and proving the full model, starting with personalized academics.{' '}
            <a href="#sierra" className="font-bold text-indigo underline underline-offset-2 hover:text-indigo/80">
              See how below.
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  )
}
