import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ModelVisual from './ModelVisual'

/*
 * Shared Outcomes. Learning Experiences Curated for Each Student. (nav "Our model"): Cady's framing from
 * slide 9 of the source of truth deck and her script (Dec 3, 2026). The four
 * graduate-level outcomes stay the same for every student; the learning experiences that
 * build them are learning experiences curated with each student, on campus and in the
 * community (ModelVisual). Outcome cards use
 * neutral accents.
 */

const outcomes = [
  {
    title: 'Knowledge',
    subtitle: 'Understanding the world through math, science, history, and language.',
    body: 'Reading and writing with depth. Mathematical reasoning. Scientific inquiry. Civic and historical understanding. The disciplinary knowledge and ways of thinking that prepare students for college, careers, and a life of continued learning.',
    top: 'border-black/15',
    accent: 'text-black/65',
  },
  {
    title: 'Skills',
    subtitle: 'The transferable capacities that make knowledge usable.',
    body: 'Communication, collaboration, problem-solving, and critical thinking. Digital and AI fluency: working with the tools that increasingly shape every field and every life.',
    top: 'border-black/15',
    accent: 'text-black/65',
  },
  {
    title: 'Habits',
    subtitle: 'What carries students through hard work and a changing world.',
    body: 'Self-direction, curiosity, resilience, agency, and interpersonal awareness. Setting goals, reflecting on progress, and keeping going when the work gets hard.',
    top: 'border-black/15',
    accent: 'text-black/65',
  },
  {
    title: 'A Viable Pathway',
    subtitle: 'Direction for life after high school, and a clear next step toward it.',
    body: 'Every student leaves with a pathway, their own plan for the life they want, and a clear next step they are ready to take: college, a credential, a first job, or a high-growth career, with the ability to support themselves along the way. The pathway grows out of years of mentoring and career-connected learning, so students can explain why it fits them.',
    note: 'Economic empowerment means a strong first job or credential, earnings that support independence, and real options.',
    top: 'border-black/15',
    accent: 'text-black/65',
  },
]

export default function WhatWeWant() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-mint"
      ref={ref}
      id="what-we-want"
      aria-labelledby="what-we-want-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            id="what-we-want-heading"
            className="text-3xl md:text-4xl font-bold text-indigo mb-6"
          >
            Shared Outcomes. Learning Experiences Curated for Each Student.
          </h2>
          <p className="text-lg text-black/70 max-w-3xl mx-auto leading-relaxed mb-4">
            At the heart of Summit&rsquo;s next step are four graduate-level outcomes: knowledge,
            skills, habits, and a viable pathway. They are what every young person develops and
            demonstrates by the time they graduate, on the way to a fulfilled life of purposeful
            work, financial independence, strong relationships, community, and health.
          </p>
          <p className="text-lg text-black/70 max-w-3xl mx-auto leading-relaxed">
            Many different learning experiences can help young people reach those outcomes: a
            chemistry lab, a math workshop, an internship, a conversation with a mentor, a counseling
            session, a college course, or a season on an athletic team. Students and adults choose
            together the experiences each student needs, and any one of them can build more than one
            outcome. Our commitment to the outcomes is unwavering. How each student gets there can be
            different.
          </p>
        </motion.div>

        {/* Each student at the center of learning experiences curated with each student */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <ModelVisual />
        </motion.div>
        <p className="text-base md:text-lg text-black/75 max-w-3xl mx-auto leading-relaxed text-center mb-14">
          When we define school this way, the walls of our buildings no longer set the boundaries of
          a Summit education. Our entire community becomes a resource for student learning.
        </p>

        {/* Four outcomes */}
        <h3 className="text-xl md:text-2xl font-bold text-indigo mb-6 text-center">The Four Outcomes Every Student Builds</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className={`bg-white border-t-4 ${o.top} rounded-xl p-6 md:p-7`}
            >
              <h4 className="text-xl font-bold text-indigo mb-2 leading-snug">{o.title}</h4>
              <p className={`text-sm font-bold italic ${o.accent} mb-4`}>{o.subtitle}</p>
              <p className="text-base text-black/70 leading-relaxed">{o.body}</p>
              {o.note && <p className="text-sm font-bold text-black/75 leading-relaxed mt-4">{o.note}</p>}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
