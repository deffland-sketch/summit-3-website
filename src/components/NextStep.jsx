import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { LearningExperiences } from './LearningExperiences'
import StudentCircle from './StudentCircle'

/*
 * A School That Adapts to Every Student (nav "How it adapts"): the second half of the framework. Same outcomes and a strong
 * foundation (sections above), made precise through time, people, and technology,
 * with relationships at the center and learning beyond the walls of the school.
 * The StudentCircle graphic (slide 10) sits beside the opening. Academics personalize first. Then how time flexes by day, week, and season, the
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
    name: 'People',
    body: 'Adults from the school and throughout the community who know each student well and bring specialized expertise. Roles are flexible enough for educators to specialize in certain capacities, so each student works with the right adult at the right time, alongside partner educators in the community.',
    link: { href: '/how-it-works/#educators', label: 'How educator roles work' },
  },
  {
    name: 'Technology',
    body: 'Technology handles the measuring and scheduling, so educators can spend their time with students. Each student’s week is built from their goals and progress. Technology recommends. People decide.',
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
          className="grid md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_320px] gap-8 md:gap-12 items-center mb-10"
        >
          <div>
          <h2 id="next-step-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            A School That Adapts to Every Student
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            We are no longer asking students to adapt to the school. We are building a school that
            adapts to them. Different students need different amounts of different supports, by day,
            by week, and across the year, and time, people, and technology work together so every
            student gets the right experience at the right time, with relationships at the center.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Anything that supports a student&rsquo;s outcomes counts, at school or beyond its walls. A
            student can leave for an internship when it&rsquo;s the right opportunity for them, any
            week of the year, take a college course, or build something real with a partner in the
            community.
          </p>
          </div>
          <StudentCircle className="w-full max-w-[300px] mx-auto md:max-w-none" />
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
