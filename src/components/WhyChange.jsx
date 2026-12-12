/*
 * Why Change (Dec 11, 2026 design pass): the question, on a full-width brown band with
 * the pace diagram (one pace, with students waiting behind it for help and ahead of it
 * for the next challenge), the three constraints, and the Gallup stat. Then "What Our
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
  'AI literacy for the world students are entering',
]

// One pace for everyone: the lesson moves along a fixed track. Students who need more
// time fall behind it and wait for help; students who are ready wait ahead of it.
function PaceDiagram() {
  const behind = [70, 104, 138, 172]
  const atPace = [318, 352, 386]
  const ahead = [540, 574, 608]
  const dot = (x, i, fill) => <circle key={`${x}-${i}`} cx={x} cy={92} r={12} fill={fill} />
  return (
    <figure className="mt-14 md:mt-16">
      <svg viewBox="0 0 700 170" className="hidden md:block w-full h-auto" role="img" aria-labelledby="pace-title">
        <title id="pace-title">
          One pace for every student: the lesson moves along a fixed track, some students fall
          behind it waiting for help, and others are ahead of it waiting for the next challenge.
        </title>
        {/* the fixed track */}
        <line x1="20" y1="92" x2="680" y2="92" stroke="#ffd2b4" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
        {/* the lesson, moving at one pace */}
        <rect x="290" y="64" width="124" height="56" rx="28" fill="none" stroke="#f6aa40" strokeWidth="2.5" />
        <path d="M424 92h34m-10-8 10 8-10 8" stroke="#f6aa40" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="352" y="146" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700" fontFamily="Arimo, sans-serif">The lesson, at one pace</text>
        {atPace.map((x, i) => dot(x, i, '#ffffff'))}
        {behind.map((x, i) => dot(x, i, '#ffd2b4'))}
        {ahead.map((x, i) => dot(x, i, '#ffd2b4'))}
        {/* brackets and labels */}
        <path d="M56 50v-8h130v8" stroke="#ffd2b4" strokeWidth="2" fill="none" />
        <text x="121" y="30" textAnchor="middle" fill="#ffd2b4" fontSize="15" fontWeight="700" fontFamily="Arimo, sans-serif">Waiting for help</text>
        <path d="M526 50v-8h96v8" stroke="#ffd2b4" strokeWidth="2" fill="none" />
        <text x="574" y="30" textAnchor="middle" fill="#ffd2b4" fontSize="15" fontWeight="700" fontFamily="Arimo, sans-serif">Waiting for the next challenge</text>
      </svg>
      {/* Phones: the same picture, stacked, so the labels stay readable */}
      <div className="md:hidden space-y-5" aria-hidden="true">
        {[
          { label: 'Waiting for the next challenge', n: 3, ring: false },
          { label: 'The lesson, at one pace', n: 3, ring: true },
          { label: 'Waiting for help', n: 4, ring: false },
        ].map((r) => (
          <div key={r.label} className="flex items-center gap-4">
            <div className={`flex gap-2 shrink-0 w-32 ${r.ring ? 'border-2 border-orange rounded-full px-3 py-2' : 'px-3'}`}>
              {Array.from({ length: r.n }).map((_, i) => (
                <span key={i} className={`w-5 h-5 rounded-full ${r.ring ? 'bg-white' : 'bg-peach'}`} />
              ))}
            </div>
            <p className={`text-base font-bold ${r.ring ? 'text-white' : 'text-peach'}`}>{r.label}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}

export default function WhyChange() {
  return (
    <>
      <section
        className="py-24 md:py-32 px-6 bg-brown text-white"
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

          <PaceDiagram />

          <ul className="grid md:grid-cols-3 gap-8 md:gap-10 mt-14 md:mt-16">
            {constraints.map((c) => (
              <li key={c.title} className="border-t-2 border-peach/40 pt-5">
                <h3 className="text-xl font-bold text-white mb-2 leading-snug">{c.title}</h3>
                <p className="text-base text-white/85 leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-16 md:mt-20 flex flex-col md:flex-row md:items-end gap-3 md:gap-8">
            <p className="text-6xl md:text-7xl font-bold text-orange leading-none shrink-0">Under 30%</p>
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
