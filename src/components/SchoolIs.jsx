import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/*
 * A School Is Fundamentally Three Things (nav "What a school is"): slide 5 of the
 * "Summit's Next Step: Strategy and 3-Year Priorities" source of truth deck and its
 * Hub script notes (Dec 2026). Rethinking school starts here: the young people it
 * serves, the outcomes we want them to achieve, and the resources we organize to help
 * them get there. The outcomes persist; the strategy redesigns how students reach them.
 * Each card points to the section below that takes it up, so this section maps the rest
 * of the page. Not model elements, so neutral accents.
 */

const parts = [
  {
    title: 'The Young People It Serves',
    body: 'Each student arrives with different strengths, interests, and unfinished learning, and starts from where they are.',
    href: '#next-step',
    link: 'A school that adapts to every student',
  },
  {
    title: 'The Outcomes We Want Them to Achieve',
    body: 'Four graduate-level outcomes every student builds by graduation: knowledge, skills, habits, and a viable pathway.',
    href: '#outcomes',
    link: 'The four outcomes',
  },
  {
    title: 'The Resources We Organize to Help Them Get There',
    body: 'Time, people, and technology, organized around what each student needs.',
    href: '#resources',
    link: 'How we organize our resources',
  },
]

export default function SchoolIs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-20 md:py-28 px-6 bg-white"
      ref={ref}
      id="what-a-school-is"
      aria-labelledby="what-a-school-is-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="what-a-school-is-heading" className="text-3xl md:text-4xl font-bold text-indigo mb-5 leading-tight">
            A School Is Fundamentally Three Things
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            Rethinking school starts with what a school is: the young people it serves, the outcomes
            we want them to achieve, and the resources we organize to help them get there.
          </p>
        </motion.div>

        <ol className="grid md:grid-cols-3 gap-5 mb-10">
          {parts.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/20 p-6 flex flex-col"
            >
              <span
                className="w-8 h-8 rounded-full bg-black/8 text-black/75 text-sm font-bold flex items-center justify-center mb-4"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="text-xl font-bold text-indigo mb-3 leading-snug">{p.title}</h3>
              <p className="text-sm md:text-base text-black/70 leading-relaxed">{p.body}</p>
              <a
                href={p.href}
                className="mt-auto pt-4 text-sm font-bold text-indigo underline underline-offset-2 hover:text-indigo/80"
              >
                {p.link}
              </a>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="bg-mint rounded-xl p-6 md:p-8"
        >
          <p className="text-base md:text-lg text-black/80 leading-relaxed max-w-3xl mb-6">
            Our outcomes stay constant. What we redesign is how each student reaches them, by
            organizing our resources around the young people we serve.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="flex items-baseline gap-4">
              <p className="text-4xl md:text-5xl font-bold text-indigo shrink-0">20+ years</p>
              <p className="text-sm md:text-base text-black/70 leading-snug">building Summit&rsquo;s current school model</p>
            </div>
            <div className="flex items-baseline gap-4">
              <p className="text-4xl md:text-5xl font-bold text-indigo shrink-0">18 months</p>
              <p className="text-sm md:text-base text-black/70 leading-snug">of deep listening that enriched it</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
