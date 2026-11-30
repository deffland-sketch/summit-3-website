import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ELEMENTS, ELEMENT_KEYS } from '../elements'
import { ElementTag } from './ElementTag'
import { LearningExperiences } from './LearningExperiences'

/*
 * The Next Step: the school model, the three model elements (all at every
 * Summit school today; deep learning experiences become as personal as the other two), how
 * time flexes by day, week, and season, and the learning experiences under each
 * element. The "Live now" line points to Sierra (#sierra), the evolved model proof
 * point.
 */

const elementStatus = {
  academic: {
    what: 'Math, science, reading and writing, and history.',
    status: 'Becoming more personal as time flexes around each student',
    next: true,
  },
  mentoring: {
    what: 'A long-term mentor and a constant mentor group.',
    status: 'Already personal to each student, and going deeper',
  },
  ccl: {
    what: 'Expeditions, internships, college courses, and industry credentials.',
    status: 'Already personal to each student, and going deeper',
    future: 'Over time, a student can leave for an internship when it’s the right opportunity for them, any week of the year.',
  },
}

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
            Excellent, Personalized Learning for Every Student
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Different students need different amounts of different supports, by day, by week, and
            across the year, and we are building a school model where they get that. Every choice
            about teaching, learning, time, and resources is intentionally aligned to what we want
            students to know, do, and become.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Today, student needs must largely be met within a fixed schedule. In Summit&rsquo;s Next
            Step, the schedule is an output of each student&rsquo;s needs.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            Summit&rsquo;s drive for personalization has been right from the start, and many
            students already experience it through mentoring and career-connected learning. The next
            step goes deeper. In deep learning experiences, students get more time and the right support
            in reading, writing, and math when they need it. Educator roles and technology evolve to
            support it.
          </p>
        </motion.div>


        {/* The three experiences: all at every school today */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <p className="font-bold text-black/80 mb-4">All three exist at every Summit school today.</p>
          <ul className="grid md:grid-cols-3 gap-5">
            {ELEMENT_KEYS.map((k) => {
              const st = elementStatus[k]
              return (
                <li
                  key={k}
                  className={`rounded-xl border-t-4 ${ELEMENTS[k].topBorder} p-6 ${
                    st.next ? 'bg-white ring-2 ring-indigo/30' : 'bg-white border border-black/8'
                  }`}
                >
                  <ElementTag element={k} size="base" />
                  <p className="text-sm md:text-base text-black/70 leading-relaxed mt-2">{st.what}</p>
                  <p className={`mt-4 text-sm font-bold ${st.next ? 'text-indigo' : 'text-black/65'}`}>{st.status}</p>
                  {st.future && <p className="mt-2 text-sm text-black/70 leading-relaxed">{st.future}</p>}
                </li>
              )
            })}
          </ul>
        </motion.div>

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
            Flexing time is how deep learning experiences become more personal: students get different
            amounts of what they need, when they need it.
          </p>
          <ul className="grid md:grid-cols-3 gap-5">
            {timescales.map((t) => (
              <li key={t.name} className="bg-white rounded-xl border border-black/8 border-t-4 border-t-indigo p-6">
                <h4 className="text-lg font-bold text-indigo mb-2">{t.name}</h4>
                <p className="text-sm md:text-base text-black/70 leading-relaxed">{t.body}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm md:text-base text-black/75 leading-relaxed mt-5 max-w-3xl">
            <span className="font-bold text-indigo">Live now:</span> Summit Sierra in Seattle is
            the first proof point of the evolved Summit model, furthest ahead in personalizing
            deep learning experiences.{' '}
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
