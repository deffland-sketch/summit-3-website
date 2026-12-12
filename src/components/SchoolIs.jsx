import { StudentGroup } from './SummitCharacters'
import { TargetIcon, ClockIcon, PeopleIcon, NetworkIcon } from './Icons'

/*
 * A School Is Fundamentally Three Things (nav "What a school is"): slide 5 of the
 * "Summit's Next Step: Strategy and 3-Year Priorities" source of truth deck and its
 * Hub script notes (Dec 2026). The turn of the story, on a full-width indigo band.
 * The diagram draws one outline labeled "A school" holding the three things, each
 * with its own picture (the students, the outcomes target, the three resources), and
 * each linking to the section below that takes it up. Then what persists and what we
 * redesign, with 20+ years and 18 months in peach.
 */

const parts = [
  {
    title: 'The Young People It Serves',
    body: 'Each student arrives with different strengths, interests, and unfinished learning, and starts from where they are.',
    href: '#next-step',
    link: 'A school that adapts to every student',
    art: (
      <div className="w-44 h-24" aria-hidden="true">
        <StudentGroup width={200} height={110} />
      </div>
    ),
  },
  {
    title: 'The Outcomes We Want Them to Achieve',
    body: 'Four graduate-level outcomes every student builds by graduation: knowledge, skills, habits, and a viable pathway.',
    href: '#outcomes',
    link: 'The four outcomes',
    art: <TargetIcon className="w-20 h-20 text-indigo" />,
  },
  {
    title: 'The Resources We Organize to Help Them Get There',
    body: 'Time, people, and technology, organized around what each student needs.',
    href: '#resources',
    link: 'How we organize our resources',
    art: (
      <div className="flex gap-3 text-indigo" aria-hidden="true">
        <ClockIcon className="w-12 h-12" />
        <PeopleIcon className="w-12 h-12" />
        <NetworkIcon className="w-12 h-12" />
      </div>
    ),
  },
]

export default function SchoolIs() {
  return (
    <section
      className="py-24 md:py-32 px-6 bg-indigo text-white"
      id="what-a-school-is"
      aria-labelledby="what-a-school-is-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-16">
          <h2
            id="what-a-school-is-heading"
            className="lg:col-span-7 text-4xl md:text-5xl font-bold leading-[1.08] text-white"
          >
            A School Is Fundamentally Three Things
          </h2>
          <p className="lg:col-span-5 lg:pt-2 text-lg text-white/90 leading-relaxed">
            Rethinking school starts with what a school is: the young people it serves, the outcomes
            we want them to achieve, and the resources we organize to help them get there.
          </p>
        </div>

        {/* One school holding the three things */}
        <div className="relative rounded-[2.5rem] border-2 border-peach/70 px-5 pt-12 pb-6 md:px-8 md:pb-8">
          <p className="absolute -top-4 left-8 md:left-10 bg-indigo px-3 text-lg font-bold text-peach">A school</p>
          <ul className="grid md:grid-cols-3 gap-5">
            {parts.map((p) => (
              <li key={p.title} className="bg-white text-black rounded-[1.75rem] p-7 flex flex-col">
                <div className="h-28 flex items-center justify-center mb-5 rounded-2xl bg-peach-tint">
                  {p.art}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-indigo leading-snug mb-3">{p.title}</h3>
                <p className="text-base text-black leading-relaxed">{p.body}</p>
                <a
                  href={p.href}
                  className="mt-auto pt-5 text-base font-bold text-indigo underline underline-offset-4 decoration-2 decoration-orange hover:text-indigo/80"
                >
                  {p.link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mt-16 md:mt-20 items-end">
          <p className="lg:col-span-6 text-2xl md:text-3xl font-bold leading-snug text-white">
            Our outcomes stay constant. What we redesign is how each student reaches them, by
            organizing our resources around the young people we serve.
          </p>
          <div className="lg:col-span-6 grid grid-cols-2 gap-8">
            <div>
              <p className="text-5xl md:text-6xl font-bold text-peach leading-none mb-2">20+</p>
              <p className="text-base text-white/90 leading-snug">years building Summit&rsquo;s current school model</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-bold text-peach leading-none mb-2">18</p>
              <p className="text-base text-white/90 leading-snug">months of deep listening that enriched it</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
