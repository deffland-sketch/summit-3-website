/*
 * Why Summit (Dec 11, 2026 redesign: Dan found the opening too text-heavy). The prose is
 * broken up by the data it rests on: who Summit is as four facts; Summit's chapters as a
 * three-step timeline, each with its numbers (98% and 3,600+ under the first chapter,
 * 100K+ and 400+ schools under the second); graduate outcomes against peer charter
 * graduates; the 2030 sentence as a statement with "prove" and "how we get there" beside
 * it; mentoring and Expeditions today (89%, 2,245, 2 in 3, moved here from the retired
 * foundation section); then why now and beyond Summit side by side, and the proof point
 * the field needs. Numbers come from the Strategy and 3-Year Priorities source of truth
 * deck and verified Expeditions roster data. Teal and orange mark mentoring and
 * career-connected learning, as everywhere on the site.
 */

// Expeditions placements this year, from 2026-27 verified roster data.
const placements = [
  '404 college course enrollments',
  '369 internships and placements',
  '203 industry credentials',
  '113 students in the new healthcare program',
]

const facts = [
  { value: '7', label: 'schools' },
  { value: '3,040', label: 'students' },
  { value: '6–12', label: 'grades served' },
  { value: '2', label: 'states: California and Washington' },
]

// Summit's chapters: a real sequence, so the steps are numbered.
const chapters = [
  {
    name: 'First chapter',
    body: 'Proved that students historically underserved by the education system could access rigorous, college-preparatory learning.',
    stats: [
      { value: '98%', label: 'four-year college acceptance, 2026' },
      { value: '3,600+', label: 'graduates across Summit schools' },
    ],
  },
  {
    name: 'Second chapter',
    body: 'Pushed further into personalized learning: mentoring, student agency, self-direction, a model built around what individual students need.',
    stats: [
      { value: '100K+', label: 'students reached through Summit Learning' },
      { value: '400+', label: 'schools in 40 states' },
    ],
  },
  {
    name: 'The next step',
    body: 'Now we have the opportunity to take another significant step: a school that adapts to every student, proven first at Summit Sierra.',
    stats: [],
  },
]

const comparisons = [
  { label: 'Average graduate annual salary', summit: '$81.1K', peer: '$70.4K', width: '87%' },
  { label: 'Graduates in strong early jobs', summit: '51%', peer: '43%', width: '84%' },
]

export default function WhySummit() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white" id="why-summit" aria-labelledby="why-summit-heading">
      <div className="max-w-6xl mx-auto">
        {/* Heading and who we are */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 md:mb-20">
          <h2 id="why-summit-heading" className="lg:col-span-5 text-4xl md:text-5xl font-bold text-indigo leading-[1.08]">
            Why Summit
          </h2>
          <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {facts.map((f) => (
              <li key={f.label} className="border-t-2 border-indigo pt-3">
                <p className="text-3xl md:text-4xl font-bold text-indigo leading-none">{f.value}</p>
                <p className="text-sm text-black mt-1.5 leading-snug">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Summit's chapters, with the numbers behind each */}
        <ol className="grid md:grid-cols-3 gap-10 md:gap-8 relative">
          {chapters.map((c, i) => (
            <li key={c.name} className="relative">
              <div className="flex items-center gap-3 mb-5">
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold shrink-0 ${
                    i === chapters.length - 1 ? 'bg-orange text-black' : 'bg-indigo text-white'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="hidden md:block flex-1 h-0.5 bg-indigo/25" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-indigo mb-2">{c.name}</h3>
              <p className="text-base md:text-lg text-black leading-relaxed mb-6">{c.body}</p>
              {c.stats.length > 0 && (
                <ul className="grid grid-cols-2 gap-4 bg-blue-tint rounded-2xl p-5">
                  {c.stats.map((s) => (
                    <li key={s.label}>
                      <p className="text-3xl font-bold text-indigo leading-none">{s.value}</p>
                      <p className="text-sm text-black mt-1.5 leading-snug">{s.label}</p>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        {/* The ambition, with what "prove" means and how we get there */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mt-20 md:mt-24 pt-14 border-t-2 border-indigo/20">
          <p className="lg:col-span-6 text-2xl md:text-3xl font-bold text-indigo leading-snug">
            By 2030, Summit will prove a model where every student gets what they need, when they
            need it, to attain economic empowerment and lead a fulfilled life in a rapidly changing
            world.
          </p>
          <div className="lg:col-span-6 space-y-5 text-lg text-black leading-relaxed">
            <p>
              We mean <span className="font-bold text-indigo">prove</span>, deliberately: a model we
              build, operate in public schools, measure, and share with the field.
            </p>
            <p>
              <span className="font-bold">How we get there:</span> Summit Sierra proves the full model,
              every other Summit school begins using flexible groupings and flexible time to accelerate
              learning, and as an organization we build one coherent talent system and the
              infrastructure for the AI era to bring the model to every school.
            </p>
          </div>
        </div>

        {/* Graduate outcomes against peers */}
        <div className="mt-16 md:mt-20 bg-blue-tint rounded-[2rem] p-7 md:p-10">
          <h3 className="text-xl md:text-2xl font-bold text-indigo mb-7">Where Summit Graduates Are Today</h3>
          <div className="grid md:grid-cols-2 gap-10">
            {comparisons.map((c) => (
              <div key={c.label}>
                <p className="text-base font-bold text-black mb-3">{c.label}</p>
                <div className="flex items-end gap-6">
                  <div>
                    <p className="text-5xl md:text-6xl font-bold text-indigo leading-none">{c.summit}</p>
                    <p className="text-sm font-bold text-indigo mt-2">Summit graduates</p>
                  </div>
                  <div className="pb-1">
                    <p className="text-3xl font-bold text-black/60 leading-none">{c.peer}</p>
                    <p className="text-sm text-black mt-2">Peer charter graduates</p>
                  </div>
                </div>
                <div className="mt-5 space-y-1.5" aria-hidden="true">
                  <div className="h-3 bg-indigo rounded-full" style={{ width: '100%' }} />
                  <div className="h-3 bg-black/15 rounded-full" style={{ width: c.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentoring and Expeditions today */}
        <div className="mt-16 md:mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-indigo mb-6">Mentoring and Expeditions Today</h3>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-[1.5rem] bg-mint p-6">
              <p className="text-5xl font-bold text-teal-ink leading-none mb-3">89%</p>
              <p className="text-base text-black leading-snug">
                of Summit students trust their mentor, who stays with them from middle school to
                graduation
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-peach-tint p-6">
              <p className="text-5xl font-bold text-orange-ink leading-none mb-3">2,245</p>
              <p className="text-base text-black leading-snug">
                personalized Expeditions placements this year in college courses, internships, and
                industry credentials
              </p>
              <ul className="mt-4 pt-4 border-t border-orange/40 space-y-1 text-sm text-black">
                {placements.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-peach-tint p-6">
              <p className="text-5xl font-bold text-orange-ink leading-none mb-3">2 in 3</p>
              <p className="text-base text-black leading-snug">
                Summit students name Expeditions as a top influence on their plan after high school
              </p>
            </div>
          </div>
          <p className="text-sm text-black/75 mt-4">
            Sources: verified Expeditions roster data, 2026&ndash;27 school year; Summit spring student
            surveys, 2024&ndash;25 and 2025&ndash;26 school years.
          </p>
        </div>

        {/* Why now, and why it matters beyond Summit */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-20 md:mt-24 pt-14 border-t-2 border-indigo/20">
          <div>
            <h3 className="text-2xl font-bold text-indigo mb-3">Why Now</h3>
            <p className="text-lg text-black leading-relaxed">
              The moment is right. The demand for this kind of school has never been clearer, and for
              the first time, AI makes it possible to handle the complexity of flexible time for every
              student at the scale of a real public system.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-indigo mb-3">Beyond Summit</h3>
            <p className="text-lg text-black leading-relaxed">
              This is about more than better Summit schools. Our democracy needs people who can think
              critically, engage across differences, exercise agency, care for one another, and take
              responsibility for something bigger than themselves. When students spend years making
              meaningful decisions, solving real problems, and contributing to their communities,
              school becomes the place where they practice building it.
            </p>
          </div>
        </div>

        {/* Track record and the proof point the field needs */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mt-16 md:mt-20 bg-indigo/[0.06] rounded-[2rem] p-7 md:p-10">
          <div className="lg:col-span-5">
            <h3 className="text-2xl md:text-3xl font-bold text-indigo leading-tight mb-4">The Proof Point the Field Needs</h3>
            <p className="text-lg text-black leading-relaxed">
              Summit Learning reached 400+ schools because the model worked. The core vision has always
              been: every student on a personalized pathway within a strong community. Summit is the
              organization with the track record, the relationships, and the institutional knowledge to
              build it.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-4 text-lg text-black leading-relaxed">
            <p>We applaud the people starting new school models from scratch. That work matters.</p>
            <p>
              But to have impact across the system, the field has to show how existing school systems
              can transition into transformative models. That&rsquo;s the work most schools, districts,
              and networks will need to do.
            </p>
            <p>
              What Summit is proving is that a real public school system, with real staff and real
              families, can make that transition.
            </p>
            <p className="font-bold text-indigo text-xl">That is the proof point that can move the system at scale.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
