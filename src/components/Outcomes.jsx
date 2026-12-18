import { BookIcon, TalkIcon, LoopIcon, PathIcon } from './Icons'

/*
 * The Four Outcomes Every Student Builds (nav "Outcomes"): the second of the three
 * things a school is (SchoolIs.jsx, slide 5 of the source of truth deck). The four
 * graduate-level outcomes persist and stay the same for every student; how each student
 * reaches them is what the next step redesigns. Dec 11, 2026 design pass: a white
 * section, a two-by-two layout with an icon per outcome and rules in place of cards,
 * and the economic empowerment note as its own band. Neutral icon color (indigo),
 * since the outcomes are not parts of the model's color coding.
 */

const outcomes = [
  {
    title: 'Knowledge',
    Icon: BookIcon,
    subtitle: 'Understanding the world through math, science, history, and language.',
    body: 'Reading and writing with depth. Mathematical reasoning. Scientific inquiry. Civic and historical understanding. The disciplinary knowledge and ways of thinking that prepare students for college, careers, and a life of continued learning.',
  },
  {
    title: 'Skills',
    Icon: TalkIcon,
    subtitle: 'The transferable capacities that make knowledge usable.',
    body: 'Communication, collaboration, problem-solving, and critical thinking. Digital and technology fluency: working with the tools that increasingly shape every field and every life.',
  },
  {
    title: 'Habits',
    Icon: LoopIcon,
    subtitle: 'What carries students through hard work and a changing world.',
    body: 'Self-direction, curiosity, resilience, agency, and interpersonal awareness. Setting goals, reflecting on progress, and keeping going when the work gets hard.',
  },
  {
    title: 'A Viable Pathway',
    Icon: PathIcon,
    subtitle: 'Direction for life after high school, and a clear next step toward it.',
    body: 'Every student leaves with a pathway, their own plan for the life they want, and a clear next step they are ready to take: college, a credential, a first job, or a high-growth career, with the ability to support themselves along the way. The pathway grows out of years of mentoring and career-connected learning, so students can explain why it fits them.',
  },
]

export default function Outcomes() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white" id="outcomes" aria-labelledby="outcomes-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-16">
          <h2 id="outcomes-heading" className="lg:col-span-6 text-4xl md:text-5xl font-bold text-indigo leading-[1.08]">
            The Four Outcomes Every Student Builds
          </h2>
          <p className="lg:col-span-6 lg:pt-2 text-lg text-black leading-relaxed">
            Four graduate-level outcomes are what every young person develops and demonstrates by the
            time they graduate, on the way to a fulfilled life of purposeful work, financial
            independence, strong relationships, community, and health. Our commitment to the outcomes
            is unwavering. How each student gets there can be different.
          </p>
        </div>

        <ul className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {outcomes.map((o) => (
            <li key={o.title} className="border-t-2 border-indigo pt-7 grid grid-cols-[auto_1fr] gap-5">
              <span className="w-16 h-16 rounded-full bg-blue-tint text-indigo flex items-center justify-center">
                <o.Icon className="w-9 h-9" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-indigo mb-1 leading-snug">{o.title}</h3>
                <p className="text-lg font-bold text-black mb-3 leading-snug">{o.subtitle}</p>
                <p className="text-base text-black/85 leading-relaxed">{o.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-14 rounded-2xl bg-peach-tint px-7 py-6 text-lg md:text-xl text-black leading-relaxed">
          <span className="font-bold">Economic empowerment:</span> a strong first job or credential,
          earnings that support independence, and real options.
        </p>
      </div>
    </section>
  )
}
