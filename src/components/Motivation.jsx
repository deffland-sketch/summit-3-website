import { motion, useInView } from 'framer-motion'
import { Fragment, useRef } from 'react'

/*
 * What Gets Students Started, and What Keeps Them Going: the logic of the model,
 * matching the Strategy and 3-Year Priorities source of truth deck (Nov 2026).
 * Getting started: mentoring and career-connected learning build purpose, a
 * personalized academic core builds relevance, and motivation follows. Keeping going:
 * the three needs from self-determination theory (Ryan and Deci). On the How It Works
 * page since Dec 11, 2026 (formerly on the main page above Amara's week). Stats: Transcend, Conversations with Kids (2022); Summit SY26 student
 * survey.
 */

// Steps in an argument, not pillars, so they use neutral accents.
const steps = [
  {
    title: 'Purpose',
    builtBy: 'Built by mentoring and career-connected learning',
    body: 'Students name what they care about and who they want to become, and shape it into a pathway. 83% of Summit students say their mentor helps them plan for life after high school.',
  },
  {
    title: 'Relevance',
    builtBy: 'Built by personalized academics',
    body: 'Personalized academics put academic work next to the experiences that give it meaning. A student headed into a clinical internship gets the biology she needs before she goes, and one back from a design internship gets the geometry it called for.',
  },
  {
    title: 'Motivation',
    builtBy: 'What follows',
    body: 'Students take on hard academic work because it moves them toward something that is theirs, and they keep at it when it gets hard.',
  },
]

// The three needs that keep motivation going (self-determination theory).
const needs = [
  { title: 'Relatedness and Strong Relationships', body: 'Known by a mentor who stays with them.' },
  { title: 'Competence and Mastery', body: 'Working at the right level, and seeing their progress.' },
  {
    title: 'Guided Autonomy and Self-Directed Learning',
    body: 'Setting their goals and confirming their week with their mentor. Growing from guided choices to student ownership.',
  },
]

export default function Motivation() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-mint"
      ref={ref}
      id="purpose-to-motivation"
      aria-labelledby="purpose-to-motivation-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="purpose-to-motivation-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            What Gets Students Started, and What Keeps Them Going
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Students work hardest when school connects to a future they can picture, and when they
            have the skills to get there. Summit has long built purpose through mentoring and
            career-connected learning.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            Flexible time carries that purpose into academics, so a student&rsquo;s math,
            science, reading and writing connect to the pathway they are building. Our focus now is
            competence: making sure every student builds the skills to direct their own learning.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 mb-10"
        >
          <p className="text-3xl md:text-4xl font-bold text-indigo shrink-0">69%</p>
          <p className="text-sm md:text-base text-black/70 leading-relaxed">
            of young people say their learning isn&rsquo;t connected to the real world.
            <span className="block text-xs text-black/60 mt-1">Transcend, Conversations with Kids, 2022</span>
          </p>
        </motion.div>

        {/* Getting started: Purpose + Relevance = Motivation. Operators sit in their own
            grid columns on wide screens and between stacked cards on narrow ones. */}
        <h3 className="text-xl md:text-2xl font-bold text-indigo mb-4">Getting Started</h3>
        <ol
          className="grid gap-3 lg:gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch"
          aria-label="Purpose plus relevance equals motivation"
        >
          {steps.map((s, i) => {
            const isResult = i === steps.length - 1
            return (
              <Fragment key={s.title}>
                {i > 0 && (
                  <li className="flex items-center justify-center" aria-hidden="true">
                    <span
                      className={`w-9 h-9 rounded-full text-xl font-bold flex items-center justify-center ${
                        isResult ? 'bg-black/75 text-white' : 'bg-white text-black/75 border border-black/15'
                      }`}
                    >
                      {isResult ? '=' : '+'}
                    </span>
                  </li>
                )}
                <motion.li
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.12 * (i + 1) }}
                  className={`rounded-xl border-t-4 border-t-black/15 p-6 ${isResult ? 'bg-white ring-2 ring-black/15' : 'bg-white'}`}
                >
                  <h4 className="text-xl font-bold text-indigo mb-2">{s.title}</h4>
                  <p className="text-sm font-bold text-black/65 mb-3">{s.builtBy}</p>
                  <p className="text-sm md:text-base text-black/70 leading-relaxed">{s.body}</p>
                </motion.li>
              </Fragment>
            )
          })}
        </ol>

        {/* Keeping going: the three needs, lighter than the cards above */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mt-14"
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-5">Keeping Going</h3>
          <ul className="grid md:grid-cols-3 gap-6">
            {needs.map((n) => (
              <li key={n.title} className="border-l-2 border-black/20 pl-4">
                <h4 className="font-bold text-black mb-1">{n.title}</h4>
                <p className="text-sm md:text-base text-black/70 leading-relaxed">{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-black/60 mt-6">
            The three needs draw on self-determination theory, one of the most studied models of
            human motivation (Ryan and Deci).
          </p>
        </motion.div>
      </div>
    </section>
  )
}
