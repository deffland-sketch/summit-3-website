import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { LearningExperiences } from './LearningExperiences'

/*
 * Made Precise: the second half of the framework. Same outcomes and a strong
 * foundation (sections above), made precise through time, talent, and technology,
 * with relationships at the center and learning beyond the walls of the school.
 * Academics personalize first. Then how time flexes by day, week, and season, the
 * Sierra "Live now" line (#sierra), and the learning experiences mapped to the
 * four outcomes. The three levers use neutral accents: brand color on the site
 * means a part of the foundation.
 */

const levers = [
  {
    name: 'Time',
    body: 'The schedule follows each student’s needs. Students learn together when that’s what’s needed and on their own when that’s what’s needed, so no one is waiting for help or waiting for the next challenge.',
  },
  {
    name: 'Talent',
    body: 'Roles flexible enough for educators to specialize in certain capacities: mentoring, content expertise, learning strategies coaching, and project facilitation, alongside partner educators in the community.',
    link: { href: '/how-it-works/#educators', label: 'How educator roles work' },
  },
  {
    name: 'Technology',
    body: 'A knowledge graph links every outcome to the experiences that build it, and each student’s week is built from their goals and progress. Technology recommends. People decide.',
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
    name: 'Season',
    body: 'Stretches of the year built around one experience, with academic work pausing and resuming around it: an internship, then a math intensive.',
  },
]

export default function NextStep() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-peach/10"
      ref={ref}
      id="next-step"
      aria-labelledby="next-step-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="next-step-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            Made Precise Through Time, Talent, and Technology
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Different students need different amounts of different supports, by day, by week, and
            across the year. Summit&rsquo;s next step makes the foundation precise, so every student
            gets the right experience at the right time, with relationships at the center.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Today, student needs must largely be met within a fixed schedule. In Summit&rsquo;s Next
            Step, the schedule is built from each student&rsquo;s needs, and learning reaches beyond
            the walls of the school: a student can leave for an internship when it&rsquo;s the right
            opportunity for them, any week of the year.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            We start with academics, making them deeply personalized and more flexible.
          </p>
        </motion.div>

        {/* The three levers */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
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
            Academics personalize first by flexing time, so students get different amounts of what
            they need, when they need it.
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
            the first proof point of the evolved Summit model, furthest ahead with more personalized
            academics.{' '}
            <a href="#sierra" className="font-bold text-indigo underline underline-offset-2 hover:text-indigo/80">
              See how below.
            </a>
          </p>
        </motion.div>

        <LearningExperiences />
      </div>
    </section>
  )
}
