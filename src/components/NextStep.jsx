import ModelVisual from './ModelVisual'
import { StudentGroup } from './SummitCharacters'
import { CurateIcon, CalendarIcon, PathIcon } from './Icons'

/*
 * A School That Adapts to Every Student (nav "How it adapts"), in Cady's words from the
 * Hub script: start with the student and design the learning journey around their needs;
 * the three "for each student" items with an icon each; learning experiences curated with
 * each student on campus and in the community (ModelVisual, without lists of experiences,
 * Dan, Dec 11, 2026); then a Wednesday morning in a Summit school a few years from now, on
 * a full-width peach field. The resources we organize (time, people, technology) are their
 * own section, Resources.jsx, placed before this one.
 */

const forEachStudent = [
  {
    lead: 'Learning experiences curated for them',
    Icon: CurateIcon,
    body: 'students and adults choose together the experiences each student needs, on campus and in the community.',
  },
  {
    lead: 'A schedule that changes with them',
    Icon: CalendarIcon,
    body: 'by the day, the week and across the year, so no one waits for help or for the next challenge.',
  },
  {
    lead: 'A pathway they own',
    Icon: PathIcon,
    body: 'with their mentor, every experience connects to their goals and their next step.',
  },
]

export default function NextStep() {
  return (
    <section id="next-step" aria-labelledby="next-step-heading" className="bg-white">
      <div className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-16">
            <h2 id="next-step-heading" className="lg:col-span-6 text-4xl md:text-5xl font-bold text-indigo leading-[1.08]">
              A School That Adapts to Every Student
            </h2>
            <div className="lg:col-span-6 lg:pt-2 space-y-4 text-lg text-black leading-relaxed">
              <p>
                Rather than starting with a fixed set of experiences and figuring out how to meet student
                needs within them, we start with the student, understand what they need to reach their
                outcomes, and design their learning journey around those needs.
              </p>
              <p className="font-bold">
                We are no longer asking students to adapt to the school. We are building a school that
                adapts to them.
              </p>
            </div>
          </div>

          <ul className="grid md:grid-cols-3 gap-10 md:gap-12 mb-20 md:mb-24">
            {forEachStudent.map((x) => (
              <li key={x.lead}>
                <span className="w-16 h-16 rounded-full bg-peach-tint text-indigo flex items-center justify-center mb-5">
                  <x.Icon className="w-9 h-9" />
                </span>
                <h3 className="text-2xl font-bold text-indigo mb-2 leading-snug">{x.lead}</h3>
                <p className="text-base text-black leading-relaxed">
                  {x.body.charAt(0).toUpperCase() + x.body.slice(1)}
                </p>
              </li>
            ))}
          </ul>

          <p className="text-xl md:text-2xl text-black leading-snug max-w-4xl mb-12">
            Many different learning experiences can help young people reach their outcomes: a
            chemistry lab, a math workshop, an internship, a conversation with a mentor, a counseling
            session, a college course, or a season on an athletic team. Any one of them can build more
            than one outcome.
          </p>
          <ModelVisual />
          <p className="text-xl md:text-2xl font-bold text-indigo leading-snug text-center max-w-3xl mx-auto mt-12">
            When we define school this way, the walls of our buildings no longer set the boundaries of
            a Summit education. Our entire community becomes a resource for student learning.
          </p>
        </div>
      </div>

      {/* A Wednesday morning, a few years from now (Cady's script, slides 10 to 12) */}
      <div className="bg-peach-tint py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-6xl md:text-7xl font-bold text-orange-ink leading-none mb-4">9:00</p>
            <h3 className="text-3xl font-bold text-indigo leading-tight mb-8">A Wednesday Morning in a Summit School</h3>
            <div className="w-full max-w-xs h-36" aria-hidden="true">
              <StudentGroup width={200} height={120} />
            </div>
          </div>
          <div className="lg:col-span-8 space-y-5 text-lg md:text-xl text-black leading-relaxed max-w-[42rem]">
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
              have something meaningful to contribute. They graduate with deep knowledge and skills, meaningful
              relationships, a sense of purpose, and the agency to pursue the life they want to lead.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
