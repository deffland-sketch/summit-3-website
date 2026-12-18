/*
 * Why Change (Dec 11, 2026 design pass): the question, on a full-width teal band (the
 * text-safe teal, so white body text clears 4.5:1), with the three constraints and the
 * Gallup stat; no diagram (Dan found the brown and the pace dots unclear). Then "What Our
 * Community Told Us" on a peach field as its own section. Language follows the 2030
 * Strategy Source of Truth and the Sierra deck. Never cite focus group participant counts.
 */

const constraints = [
  {
    title: 'A Fixed Bell Schedule',
    body: 'Every student gets the same minutes on the same subjects, whatever they already know.',
  },
  {
    title: 'The Same Pace for Every Student',
    body: 'Students arrive with different strengths, interests, and unfinished learning. At one pace, some wait for help and others wait for the next challenge.',
  },
  {
    title: 'One Role Asked to Carry Nearly Everything',
    body: 'Teaching, grading, reviewing data, planning, and mentoring, all held by one role, with school leaders stretched thin too.',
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
  'Technology literacy for the world students are entering',
]

export default function WhyChange() {
  return (
    <>
      <section
        className="py-24 md:py-32 px-6 bg-teal-ink text-white"
        id="why-change"
        aria-labelledby="why-change-heading"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <h2
              id="why-change-heading"
              className="lg:col-span-7 text-4xl md:text-5xl font-bold leading-[1.08] text-white"
            >
              Students Spend So Much Time Waiting, for Help or for the Next Challenge
            </h2>
            <div className="lg:col-span-5 lg:pt-2 space-y-4 text-lg text-white/90 leading-relaxed">
              <p>
                Young people are disengaged from school, and recent graduates are underemployed.
                Unemployment for ages 22 to 27 is at a decade high, excluding pandemic years.
              </p>
              <p>
                Time is a school&rsquo;s most valuable resource, and 150 years in, most schools still
                treat it as fixed. When every student moves at the same pace, some wait for help while
                others wait for the next challenge.
              </p>
            </div>
          </div>

          <ul className="grid md:grid-cols-3 gap-8 md:gap-10 mt-16 md:mt-20">
            {constraints.map((c) => (
              <li key={c.title} className="border-t-2 border-white/40 pt-5">
                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{c.title}</h3>
                <p className="text-base text-white/85 leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 md:mt-20 flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
            <p className="text-6xl md:text-7xl font-bold text-peach leading-none shrink-0">Under 30%</p>
            <p className="text-lg text-white/90 leading-snug max-w-md">
              of high schoolers feel very prepared for life after graduation.
              <span className="block text-sm text-white/70 mt-1">Gallup, Walton Family Foundation, and JFF, 2025</span>
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-20 md:py-28 px-6 bg-peach-tint"
        id="community"
        aria-labelledby="community-heading"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="community-heading" className="text-3xl md:text-4xl font-bold text-indigo leading-tight mb-5">
              What Our Community Told Us
            </h2>
            <p className="text-lg text-black leading-relaxed mb-4">
              Fall 2025 focus groups with students, caregivers and educators across every Summit
              community asked us to keep what works and build what students need next.
            </p>
            <p className="text-lg text-black leading-relaxed">
              These signals match what families across the country are asking for, and what employers
              now expect from graduates. They co-developed and affirmed the next step.
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-10">
            {[
              { label: 'Keep', items: keep, mark: 'bg-teal' },
              { label: 'Build', items: build, mark: 'bg-orange' },
            ].map((col) => (
              <div key={col.label}>
                <h3 className="text-2xl font-bold text-black mb-4 pb-3 border-b-2 border-black">{col.label}</h3>
                <ul>
                  {col.items.map((k) => (
                    <li key={k} className="flex gap-3 items-start py-3 border-b border-black/15 text-lg text-black leading-snug">
                      <span className={`w-2.5 h-2.5 rounded-full ${col.mark} shrink-0 mt-2`} aria-hidden="true" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
