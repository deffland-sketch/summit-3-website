import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/*
 * Why Summit. The "Mentoring and Expeditions Today" proof points (89%, 2,245, 2 in 3)
 * moved here from the retired foundation section on Dec 11, 2026; numbers come from the
 * Strategy and 3-Year Priorities source of truth deck and verified Expeditions roster
 * data. Teal and orange mark mentoring and career-connected learning, as everywhere on
 * the site.
 */

// Expeditions placements this year, from 2026-27 verified roster data.
const placements = [
  '404 college course enrollments',
  '369 internships and placements',
  '203 industry credentials',
  '113 students in the new healthcare program',
]

export default function WhySummit() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-white"
      ref={ref}
      id="why-summit"
      aria-labelledby="why-summit-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 id="why-summit-heading" className="text-3xl md:text-4xl font-bold text-indigo">
            Why Summit
          </h2>
        </motion.div>

        {/* Three chapters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-3xl mx-auto mb-14 space-y-4 text-base md:text-lg text-black leading-relaxed"
        >
          <p>
            Summit's first chapter proved that students historically underserved by the education
            system could access rigorous, college-preparatory learning. Our second chapter pushed
            further into personalized learning: mentoring, student agency, self-direction, a
            model built around what individual students need. Now we have the opportunity to take
            another significant step.
          </p>
          <p>
            By 2030, Summit will prove a model where every student gets what they need, when they
            need it, to attain economic empowerment and lead a fulfilled life in a rapidly changing
            world.
          </p>
          <p>
            We mean <span className="font-bold text-indigo">prove</span>, deliberately: a model we
            build, operate in public schools, measure, and share with the field.
          </p>
          <p>
            How we get there: Summit Sierra proves the full model, every other Summit school begins
            using flexible groupings and flexible time to accelerate learning, and as an organization
            we build one coherent talent system and the infrastructure for the AI era to bring the
            model to every school.
          </p>
          <p>
            And the moment is right. The demand for this kind of school has never been clearer, and
            for the first time, AI makes it possible to handle the complexity of flexible time for
            every student at the scale of a real public system.
          </p>
          <p>
            And this is about more than better Summit schools. Our democracy needs people who can
            think critically, engage across differences, exercise agency, care for one another, and
            take responsibility for something bigger than themselves. When students spend years
            making meaningful decisions, solving real problems, and contributing to their
            communities, school becomes the place where they practice building it.
          </p>
        </motion.div>

        {/* Who we are */}
        <p className="text-center font-bold text-black/70 mb-8">
          Seven schools &middot; 3,040 students &middot; Grades 6&ndash;12 &middot; California and Washington
        </p>

        {/* Stats: comparison stats with peer contrast */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Salary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-xl p-6 border border-black/8 border-t-4 border-t-black/15"
          >
            <p className="text-sm text-black/50 font-bold mb-2">Average graduate annual salary</p>
            <div className="flex items-end gap-4">
              <div>
                <p className="text-4xl md:text-5xl font-bold text-indigo">$81.1K</p>
                <p className="text-sm font-bold text-indigo/70 mt-1">Summit graduates</p>
              </div>
              <div className="pb-1">
                <p className="text-2xl md:text-3xl font-bold text-black/45">$70.4K</p>
                <p className="text-xs text-black/55 mt-1">Peer charter graduates</p>
              </div>
            </div>
            {/* Visual bar comparison */}
            <div className="mt-4 space-y-1.5">
              <div className="h-3 bg-black/60 rounded-full" style={{ width: '100%' }} />
              <div className="h-3 bg-black/10 rounded-full" style={{ width: '87%' }} />
            </div>
          </motion.div>

          {/* Strong early jobs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="bg-white rounded-xl p-6 border border-black/8 border-t-4 border-t-black/15"
          >
            <p className="text-sm text-black/50 font-bold mb-2">Graduates in strong early jobs</p>
            <div className="flex items-end gap-4">
              <div>
                <p className="text-4xl md:text-5xl font-bold text-indigo">51%</p>
                <p className="text-sm font-bold text-indigo/70 mt-1">Summit graduates</p>
              </div>
              <div className="pb-1">
                <p className="text-2xl md:text-3xl font-bold text-black/45">43%</p>
                <p className="text-xs text-black/55 mt-1">Peer charter graduates</p>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              <div className="h-3 bg-black/60 rounded-full" style={{ width: '100%' }} />
              <div className="h-3 bg-black/10 rounded-full" style={{ width: '84%' }} />
            </div>
          </motion.div>
        </div>

        {/* Single stats row */}
        <div className="grid grid-cols-3 gap-4 mb-14">
          {/* Graduates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.26 }}
            className="text-center p-5"
          >
            <p className="text-3xl md:text-4xl font-bold text-indigo mb-1">3,600+</p>
            <p className="text-sm text-black/60 font-bold">Graduates across Summit schools</p>
          </motion.div>

          {/* Summit Learning: hero stat */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.34 }}
            className="text-center bg-white rounded-xl p-5 border border-black/8 border-t-4 border-t-black/15"
          >
            <p className="text-3xl md:text-4xl font-bold text-indigo mb-1">100K+</p>
            <p className="text-sm text-black/60 font-bold">Students reached via Summit Learning</p>
            <p className="text-indigo font-bold text-lg mt-2">400+ schools in 40 states</p>
          </motion.div>

          {/* College acceptance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.42 }}
            className="text-center p-5"
          >
            <p className="text-3xl md:text-4xl font-bold text-indigo mb-1">98%</p>
            <p className="text-sm text-black/60 font-bold">Four-year college acceptance</p>
            <p className="text-xs text-black/55 mt-1">2026</p>
          </motion.div>
        </div>

        {/* Mentoring and Expeditions today */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-5 text-center">Mentoring and Expeditions Today</h3>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-teal/[0.08] p-5">
              <p className="text-4xl font-bold text-teal-ink mb-1">89%</p>
              <p className="text-sm md:text-base text-black/75 leading-snug">
                of Summit students trust their mentor, who stays with them from middle school to
                graduation
              </p>
            </div>
            <div className="rounded-xl bg-orange/10 p-5">
              <p className="text-4xl font-bold text-orange-ink mb-1">2,245</p>
              <p className="text-sm md:text-base text-black/75 leading-snug">
                personalized Expeditions placements this year in college courses, internships, and
                industry credentials
              </p>
              <ul className="mt-3 pt-3 border-t border-orange/30 space-y-1 text-xs text-black/70">
                {placements.map((p) => (
                  <li key={p} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-orange/10 p-5">
              <p className="text-4xl font-bold text-orange-ink mb-1">2 in 3</p>
              <p className="text-sm md:text-base text-black/75 leading-snug">
                Summit students name Expeditions as a top influence on their plan after high school
              </p>
            </div>
          </div>
          <p className="text-xs text-black/60 mt-4">
            Sources: verified Expeditions roster data, 2026&ndash;27 school year; Summit spring student
            surveys, 2024&ndash;25 and 2025&ndash;26 school years.
          </p>
        </motion.div>

        {/* Framing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-lg text-black leading-relaxed text-center">
            Summit Learning reached 400+ schools because the model worked. The core vision has
            always been: every student on a personalized pathway within a strong community. Summit
            is the organization with the track record, the relationships, and the institutional
            knowledge to build it.
          </p>
        </motion.div>

        {/* The proof point the field needs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="max-w-3xl mx-auto mt-16"
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-4">
            The Proof Point the Field Needs
          </h3>
          <div className="space-y-4 text-base text-black leading-relaxed">
            <p>
              We applaud the people starting new school models from scratch. That work matters.
            </p>
            <p>
              But to have impact across the system, the field has to show how existing school
              systems can transition into transformative models. That's the work most schools,
              districts, and networks will need to do.
            </p>
            <p>
              What Summit is proving is that a real public school system, with real staff and
              real families, can make that transition.
            </p>
            <p className="font-bold text-indigo text-lg">
              That is the proof point that can move the system at scale.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
