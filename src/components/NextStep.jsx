import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/*
 * A School That Adapts to Every Student (nav "How it adapts"), in Cady's words from the
 * Dec 3, 2026 script: start with the student and design the learning journey around their
 * needs; a Wednesday morning in a Summit school a few years from now (slides 10 to 12);
 * then the three resources we organize differently (time, people, technology, as on slide 9
 * and the slide 14 contrasts), how time flexes, and the Sierra "Live now" line. The levers
 * use neutral accents. The learning experiences table (LearningExperiences.jsx) was retired
 * from this page on Dec 3, 2026, when learning experiences curated with each student replaced
 * the eight types. The three "for each student" items follow the Dec 2026 strategy language.
 */

// What a school that adapts to every student means for each student. Not model
// elements, so neutral accents.
const forEachStudent = [
  {
    lead: 'Learning experiences curated for them',
    body: 'students and adults choose together the experiences each student needs, on campus and in the community.',
  },
  {
    lead: 'A schedule that changes with them',
    body: 'by the day, the week and across the year, so no one waits for help or for the next challenge.',
  },
  {
    lead: 'A pathway they own',
    body: 'with their mentor, every experience connects to their goals and their next step.',
  },
]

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
            A School That Adapts to Every Student
          </h2>
          <p className="text-base md:text-lg text-black/80 leading-relaxed mb-4">
            Rather than starting with a fixed set of experiences and figuring out how to meet student
            needs within them, we start with the student, understand what they need to reach their
            outcomes, and design their learning journey around those needs.
          </p>
          <p className="text-base md:text-lg text-black/80 leading-relaxed">
            We are no longer asking students to adapt to the school. We are building a school that
            adapts to them.
          </p>
        </motion.div>

        {/* What that means for each student */}
        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid md:grid-cols-3 gap-6 mb-14"
        >
          {forEachStudent.map((x) => (
            <li key={x.lead} className="border-l-2 border-black/20 pl-4">
              <p className="text-sm md:text-base text-black/75 leading-relaxed">
                <span className="font-bold text-black">{x.lead}:</span> {x.body}
              </p>
            </li>
          ))}
        </motion.ul>

        {/* A Wednesday morning, a few years from now (Cady's script, slides 10 to 12) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/20 p-6 md:p-10 mb-16"
        >
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-5">A Wednesday Morning in a Summit School</h3>
          <div className="space-y-4 text-base md:text-lg text-black/80 leading-relaxed max-w-3xl">
            <p>
              Imagine walking into a Summit school on a Wednesday morning, a few years from now. It&rsquo;s
              9 a.m. Some students are already working. Others are coming in alongside you, and
              educators greet them by name. One asks about last night&rsquo;s basketball game. Another
              checks in on a college application. A third notices a student who seems quieter than
              usual and takes a moment to check in.
            </p>
            <p>
              Young people gather in mentor communities, reflecting on their goals, supporting one
              another, and laughing together. Every student is known. Every student belongs. That part
              of Summit hasn&rsquo;t changed. But as you walk further in, you notice that not every
              student is doing the same thing at the same time. That is intentional.
            </p>
            <p>
              A student meets with their mentor to talk through a challenge at home. Seven students work
              with a science educator to get ready for tomorrow&rsquo;s chemistry lab. One of them
              entered Summit years behind in foundational skills, and today they&rsquo;re getting the
              instruction they need to take part fully alongside their peers. Nearby, a math specialist
              helps students strengthen the skills they need next, while others who have shown mastery
              take on harder problems. No one is waiting to learn.
            </p>
            <p>
              Down the hall, a career coach helps a student prepare for an interview. This student has
              always loved building things but never imagined it could become a career. Later today,
              they&rsquo;ll leave campus for an internship, because this is the right opportunity for
              this student, at this moment.
            </p>
            <p>
              Now imagine a young person experiencing this for years. They learn that struggling
              doesn&rsquo;t mean they aren&rsquo;t capable, that their interests matter, and that they
              have something meaningful to contribute. They graduate with academic mastery, meaningful
              relationships, a sense of purpose, and the agency to pursue the life they want to lead.
            </p>
          </div>
        </motion.div>

        <h3 className="text-xl md:text-2xl font-bold text-indigo mb-5">How We Organize Our Resources</h3>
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
              <h4 className="text-xl font-bold text-indigo mb-2">{l.name}</h4>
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
