import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ModelVisual from './ModelVisual'

/*
 * A School That Adapts to Every Student (nav "How it adapts"), in Cady's words from the
 * Hub script: start with the student and design the learning journey around their needs;
 * the three "for each student" items; learning experiences curated with each student on
 * campus and in the community (ModelVisual, moved here from the retired "Shared Outcomes"
 * section on Dec 11, 2026); then a Wednesday morning in a Summit school a few years from
 * now. The resources we organize (time, people, technology) are their own section,
 * Resources.jsx, placed before this one.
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

        {/* Learning experiences curated with each student, on campus and in the community */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-base md:text-lg text-black/80 leading-relaxed max-w-3xl mb-8">
            Many different learning experiences can help young people reach their outcomes: a
            chemistry lab, a math workshop, an internship, a conversation with a mentor, a counseling
            session, a college course, or a season on an athletic team. Any one of them can build more
            than one outcome.
          </p>
          <ModelVisual />
          <p className="text-base md:text-lg text-black/75 max-w-3xl mx-auto leading-relaxed text-center mt-8">
            When we define school this way, the walls of our buildings no longer set the boundaries of
            a Summit education. Our entire community becomes a resource for student learning.
          </p>
        </motion.div>

        {/* A Wednesday morning, a few years from now (Cady's script, slides 10 to 12) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/20 p-6 md:p-10"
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

      </div>
    </section>
  )
}
