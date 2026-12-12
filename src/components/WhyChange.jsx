import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/*
 * Why Change: the concern, and the time argument that frames the whole site, then
 * what our community told us in the fall 2025 focus groups (moved here from the retired
 * foundation section on Dec 11, 2026). Language follows the 2030 Strategy Source of Truth
 * and the Sierra deck (Oct 2026). Never cite focus group participant counts.
 */

const constraints = [
  {
    title: 'A Fixed Bell Schedule',
    body: 'Every student gets the same minutes on the same subjects, whatever they already know.',
    top: 'border-t-black/15',
  },
  {
    title: 'The Same Pace for Every Student',
    body: 'Students arrive with different strengths, interests, and unfinished learning. At one pace, some wait for help and others wait for the next challenge.',
    top: 'border-t-black/15',
  },
  {
    title: 'One Role Asked to Carry Nearly Everything',
    body: 'Teaching, grading, reviewing data, planning, and mentoring, all held by one role, with school leaders stretched thin too.',
    top: 'border-t-black/15',
  },
]

// What the fall 2025 focus groups asked us to keep and build (source of truth deck, slide 6).
const keep = [
  'Great educators',
  'Deep mentoring and relationships',
  'College-ready academic expectations',
  'Real-world, career-connected learning',
]
const build = [
  'More flexibility in how and when learning happens',
  'AI literacy for the world students are entering',
]

export default function WhyChange() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-peach/15"
      ref={ref}
      id="why-change"
      aria-labelledby="why-change-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="why-change-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            Students Spend So Much Time Waiting, for Help or for the Next Challenge
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            Young people are disengaged from school, and recent graduates are underemployed.
            Unemployment for ages 22 to 27 is at a decade high, excluding pandemic years.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mt-4">
            Time is a school&rsquo;s most valuable resource, and 150 years in, most schools still treat
            it as fixed. When every student moves at the same pace, some wait for help while others
            wait for the next challenge.
          </p>
        </motion.div>

        <ul className="grid md:grid-cols-3 gap-5 mb-10">
          {constraints.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className={`bg-white border-t-4 ${c.top} rounded-xl p-6`}
            >
              <h3 className="text-lg font-bold text-indigo mb-2 leading-snug">{c.title}</h3>
              <p className="text-sm md:text-base text-black/70 leading-relaxed">{c.body}</p>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 mb-16"
        >
          <p className="text-3xl md:text-4xl font-bold text-indigo shrink-0">Fewer than 30%</p>
          <p className="text-sm md:text-base text-black/70 leading-relaxed">
            of high schoolers feel very prepared for life after graduation.
            <span className="block text-xs text-black/60 mt-1">Gallup, Walton Family Foundation, and JFF, 2025</span>
          </p>
        </motion.div>
        {/* What our community told us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-2">What Our Community Told Us</h3>
          <p className="text-base text-black/75 leading-relaxed mb-5 max-w-3xl">
            Fall 2025 focus groups with students, caregivers and educators across every Summit
            community asked us to keep what works and build what students need next.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { label: 'Keep', items: keep },
              { label: 'Build', items: build },
            ].map((col) => (
              <div key={col.label} className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/15 p-6">
                <h4 className="font-bold text-indigo mb-3">{col.label}</h4>
                <ul className="space-y-2">
                  {col.items.map((k) => (
                    <li key={k} className="flex gap-2 text-sm md:text-base text-black/75">
                      <span className="text-black/50 font-bold" aria-hidden="true">•</span>
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-base text-black/75 leading-relaxed mt-5 max-w-3xl">
            These signals match what families across the country are asking for, and what employers
            now expect from graduates. They co-developed and affirmed the next step.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
