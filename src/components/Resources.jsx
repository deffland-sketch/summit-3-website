import { ClockIcon, PeopleIcon, NetworkIcon } from './Icons'

/*
 * How We Organize Our Resources (nav "Resources"): the third of the three things a school
 * is (SchoolIs.jsx, slide 5 of the source of truth deck). Time, people, and technology,
 * in Cady's slide 14 contrasts and Hub script, then how time flexes by day, week and year,
 * and the Sierra "Live now" line. Dec 11, 2026 design pass: a teal-tint field, one icon
 * per resource with rules in place of cards, and a small picture of each timescale in
 * which the changed block carries its model color against neutral blocks: a lesson
 * added overnight (academics, indigo), a full day in the field (career-connected
 * learning, orange), an internship stretch (orange) then a math intensive (indigo).
 */

const levers = [
  {
    name: 'Time',
    Icon: ClockIcon,
    body: 'We organize time around students. Students learn together when that’s what they need and on their own when that’s what they need, and the schedule becomes an output of student needs, rather than a constraint those needs must fit inside.',
  },
  {
    name: 'People',
    Icon: PeopleIcon,
    body: 'We organize adult expertise around student needs: the specialized expertise and relationships each student needs, drawing on adults throughout our schools and communities. Roles are flexible enough for educators to specialize in certain capacities, so each student works with the right adult at the right time.',
    link: { href: '/how-it-works/#educators', label: 'How educator roles work' },
  },
  {
    name: 'Technology',
    Icon: NetworkIcon,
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

// Day: the next morning's blocks, with one lesson added overnight.
function DayPicture() {
  return (
    <div className="flex gap-1.5 items-end h-16" aria-hidden="true">
      {[0, 1, 2].map((i) => <span key={i} className="flex-1 h-12 rounded-md bg-black/10" />)}
      <span className="flex-1 h-12 rounded-md bg-indigo flex items-center justify-center text-white font-bold text-xl">+</span>
      {[4, 5].map((i) => <span key={i} className="flex-1 h-12 rounded-md bg-black/10" />)}
    </div>
  )
}

// Week: five days, each built differently for this student.
function WeekPicture() {
  const days = [
    [3, 2, 3],
    [2, 4, 2],
    [8],
    [4, 2, 2],
    [2, 3, 3],
  ]
  return (
    <div className="flex gap-1.5 h-16" aria-hidden="true">
      {days.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col gap-1">
          {d.map((h, j) => (
            <span
              key={j}
              className={`rounded-sm ${i === 2 ? 'bg-orange' : 'bg-black/10'}`}
              style={{ flexGrow: h }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

// Year: stretches built around one experience, academic work pausing and resuming.
function YearPicture() {
  return (
    <div className="flex gap-1.5 h-16 items-center" aria-hidden="true">
      <span className="h-12 rounded-md bg-black/10" style={{ flexGrow: 3 }} />
      <span className="h-12 rounded-md bg-orange" style={{ flexGrow: 2 }} />
      <span className="h-12 rounded-md bg-black/10" style={{ flexGrow: 2 }} />
      <span className="h-12 rounded-md bg-indigo" style={{ flexGrow: 1.5 }} />
      <span className="h-12 rounded-md bg-black/10" style={{ flexGrow: 3 }} />
    </div>
  )
}

const pictures = { Day: DayPicture, Week: WeekPicture, Year: YearPicture }

export default function Resources() {
  return (
    <section className="py-24 md:py-32 px-6 bg-mint" id="resources" aria-labelledby="resources-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-16">
          <h2 id="resources-heading" className="lg:col-span-6 text-4xl md:text-5xl font-bold text-indigo leading-[1.08]">
            How We Organize Our Resources
          </h2>
          <p className="lg:col-span-6 lg:pt-2 text-lg text-black leading-relaxed">
            To help every student reach those outcomes, we organize time, people, and technology
            differently.
          </p>
        </div>

        <ul className="grid md:grid-cols-3 gap-10 md:gap-12">
          {levers.map((l) => (
            <li key={l.name} className="flex flex-col">
              <span className="w-16 h-16 rounded-full bg-white text-teal-ink flex items-center justify-center mb-5">
                <l.Icon className="w-9 h-9" />
              </span>
              <h3 className="text-2xl font-bold text-indigo mb-3 pb-3 border-b-2 border-teal">{l.name}</h3>
              <p className="text-base text-black leading-relaxed">{l.body}</p>
              {l.link && (
                <a
                  href={l.link.href}
                  className="mt-auto pt-5 text-base font-bold text-indigo underline underline-offset-4 decoration-2 decoration-teal hover:text-indigo/80"
                >
                  {l.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-20 md:mt-24 bg-white rounded-[2rem] p-7 md:p-10">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 mb-10">
            <h3 className="lg:col-span-6 text-2xl md:text-3xl font-bold text-indigo leading-tight">
              Time Flexes by Day, by Week, and Across the Year
            </h3>
            <p className="lg:col-span-6 text-lg text-black leading-relaxed">
              Time flexes around each student, so they get different amounts of what they need, when
              they need it.
            </p>
          </div>
          <ul className="grid md:grid-cols-3 gap-10">
            {timescales.map((t) => {
              const Picture = pictures[t.name]
              return (
                <li key={t.name}>
                  <Picture />
                  <h4 className="text-xl font-bold text-indigo mt-5 mb-2">{t.name}</h4>
                  <p className="text-base text-black leading-relaxed">{t.body}</p>
                </li>
              )
            })}
          </ul>
          <p className="text-base text-black leading-relaxed mt-10 pt-6 border-t border-black/10">
            <span className="font-bold text-indigo">Live now:</span> Summit Sierra in Seattle is
            building and proving the full model, starting with personalized academics.{' '}
            <a href="#sierra" className="font-bold text-indigo underline underline-offset-4 decoration-2 decoration-orange hover:text-indigo/80">
              See how below
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
