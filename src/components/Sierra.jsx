import { LoopIcon } from './Icons'

/*
 * Summit Sierra: the first proof point (Dec 11, 2026 redesign; field moved to light blue tint 1,
 * #b9dce6, so Sierra reads as its own chapter between Amara's week and Why Summit). Copy is from Dan's Nov 2026
 * spec, drawn from the Sierra 11/9 site visit deck. One light blue field; the heading and
 * intro, then the foundation as a band of big numbers; then four rows, each with its
 * heading and short text on the left and one picture on the right: the week in academics
 * (stacked bars), the shape of a day (morning and afternoon in academics shades with
 * mentoring running under the whole day, then the rising steps of student ownership), the
 * listen, adjust, check again loop with what we heard and changed, and the five measures.
 * Every color is paired with a text label.
 */

const types = [
  { key: 'di', label: 'Direct instruction', color: '#4b4b96', text: 'text-white' },
  { key: 'pf', label: 'Practice and feedback', color: '#8585bf', text: 'text-black' },
  { key: 'dd', label: 'Discussion and dialogue', color: '#c3c3e2', text: 'text-black' },
]

const students = [
  { name: 'Student A', mix: { di: 45, pf: 30, dd: 25 } },
  { name: 'Student B', mix: { di: 20, pf: 55, dd: 25 } },
  { name: 'Student C', mix: { di: 20, pf: 30, dd: 50 } },
]

// How student ownership grows, drawn as rising steps: height and darkness carry the
// order (not a model element), and every step has its label.
const progression = [
  { label: 'Structured', h: 'h-8', w: 'w-1/4', fill: 'bg-black/10' },
  { label: 'Guided choice', h: 'h-14', w: 'w-2/4', fill: 'bg-black/20' },
  { label: 'More independence', h: 'h-20', w: 'w-3/4', fill: 'bg-black/35' },
  { label: 'Student ownership', h: 'h-28', w: 'w-full', fill: 'bg-black/75' },
]

const foundation = [
  {
    label: 'Academics',
    stat: '+10 points',
    body: 'in students meeting the English language arts standard, from the 2024–25 to the 2025–26 school year. Math proficiency also rose by 4%.',
  },
  {
    label: 'A clear next step',
    stat: '100%',
    body: 'of 2025–26 graduates graduated and were accepted to at least one college. More than 80% of first-generation graduates have enrolled in college for three straight years.',
  },
  {
    label: 'Teams',
    stat: null,
    body: 'Students stayed, key teachers stayed, and the team chose and designed this model together.',
  },
]

const loop = [
  { step: 'Listen', desc: 'Compare what we built with what students experience' },
  { step: 'Adjust', desc: 'Redesign with teachers and students' },
  { step: 'Check again', desc: null },
]

const examples = [
  {
    title: 'Mentoring',
    heard: 'The three daily touchpoints were in place, and students wanted mentor time to focus more on growth and community.',
    changed: 'A morning launch with independent reading, goal setting with one goal per rotation plus a habit goal, and end-of-day community building from a student-chosen menu.',
  },
  {
    title: 'Student-directed learning',
    heard: 'Students valued independent work and asked for predictable time with teachers and peers.',
    changed: 'Afternoon focus blocks became targeted skill and academic workshops, guided practice with teachers, and academic extension workshops.',
  },
]

const measures = [
  { label: 'Academic growth', body: 'Growth on MAP Growth assessments for students who start below grade level' },
  { label: 'Belonging', body: 'Students feel they belong and can name a trusted adult' },
  { label: 'Ownership', body: 'Students identify what they need and choose the right support' },
  { label: 'Teacher time', body: 'More of teachers’ time goes to high-impact work' },
  { label: 'A clear next step', body: 'On-track progress toward high-value credentials, early college credit, and a clear next step before graduation' },
]

function Row({ title, intro, children }) {
  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 pt-12 md:pt-14 mt-12 md:mt-14 border-t-2 border-indigo/30">
      <div className="lg:col-span-4">
        <h3 className="text-2xl md:text-3xl font-bold text-indigo leading-tight mb-4">{title}</h3>
        <div className="text-lg text-black leading-relaxed space-y-3">{intro}</div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </div>
  )
}

export default function Sierra() {
  return (
    <section className="py-24 md:py-32 px-6 bg-blue-mid" id="sierra" aria-labelledby="sierra-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-base font-bold text-black mb-3">The first proof point</p>
            <h2 id="sierra-heading" className="text-4xl md:text-5xl font-bold text-indigo leading-[1.08]">
              Summit Sierra: Where We Prove the Model
            </h2>
          </div>
          <p className="lg:col-span-5 lg:pt-10 text-lg text-black leading-relaxed">
            Summit Sierra in Seattle is building and proving the full model: a fully personalized
            high school. Sierra&rsquo;s design team of teachers and students chose this model
            together, and they are building it on a strong foundation.
          </p>
        </div>

        {/* The foundation, as a band of numbers */}
        <div className="mt-14 bg-white rounded-[2rem] p-7 md:p-10">
          <h3 className="text-xl font-bold text-indigo mb-7">The Foundation Sierra Is Building On</h3>
          <ul className="grid md:grid-cols-3 gap-8 md:gap-10">
            {foundation.map((f) => (
              <li key={f.label} className="md:border-l-2 md:border-indigo/20 md:pl-8 first:border-0 first:pl-0">
                <p className="text-base font-bold text-black mb-2">{f.label}</p>
                {f.stat ? (
                  <>
                    <p className="text-5xl md:text-6xl font-bold text-indigo leading-none mb-3">{f.stat}</p>
                    <p className="text-base text-black leading-relaxed">{f.body}</p>
                  </>
                ) : (
                  <p className="text-2xl font-bold text-indigo leading-snug">{f.body}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <Row
          title="Starting With Three Learning Experiences in Academics"
          intro={
            <p>
              Sierra is starting with three in academics: direct instruction, practice and feedback,
              and discussion and dialogue. Every student gets all three. What flexes is how much of each.
            </p>
          }
        >
          <figure className="bg-white rounded-[1.5rem] p-6 md:p-8">
            <figcaption className="text-base font-bold text-black mb-4">Illustrative: one week in academics</figcaption>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 mb-5" aria-label="Legend">
              {types.map((t) => (
                <li key={t.key} className="flex items-center gap-2 text-sm text-black">
                  <span className="w-3.5 h-3.5 rounded-sm" style={{ backgroundColor: t.color }} aria-hidden="true" />
                  {t.label}
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {students.map((s) => {
                const desc = types.map((t) => `${t.label.toLowerCase()} ${s.mix[t.key]}%`).join(', ')
                return (
                  <li key={s.name} className="grid grid-cols-[5rem_1fr] items-center gap-3">
                    <span className="text-sm font-bold text-black">{s.name}</span>
                    <div className="flex h-11 rounded-lg overflow-hidden" role="img" aria-label={`${s.name}: ${desc}`}>
                      {types.map((t) => (
                        <div
                          key={t.key}
                          className={`flex items-center justify-center text-sm font-bold ${t.text}`}
                          style={{ width: `${s.mix[t.key]}%`, backgroundColor: t.color }}
                          aria-hidden="true"
                        >
                          {s.mix[t.key]}%
                        </div>
                      ))}
                    </div>
                  </li>
                )
              })}
            </ul>
          </figure>
        </Row>

        <Row
          title="A Day at Sierra Today"
          intro={
            <>
              <p>
                Mornings are collaborative learning. Afternoons are student-directed. Mentoring runs
                through the whole day.
              </p>
              <p>Our aim this spring: students build part of their own weekly schedule.</p>
            </>
          }
        >
          <figure className="bg-white rounded-[1.5rem] p-6 md:p-8">
            <figcaption className="sr-only">
              The shape of a day at Sierra: a morning of collaborative learning in three 50-minute blocks on
              an A/B schedule, an afternoon of student-directed learning in about a 2.5-hour block, and
              mentoring through the whole day in three touchpoints.
            </figcaption>
            <div className="grid sm:grid-cols-[3fr_2.5fr] gap-1.5" aria-hidden="true">
              <div className="rounded-t-xl bg-indigo text-white p-5">
                <p className="text-sm font-bold text-white/85">Morning</p>
                <p className="text-lg font-bold leading-snug mt-1">Collaborative learning</p>
                <p className="text-sm text-white/90 mt-1">Three 50-minute blocks on an A/B schedule</p>
                <p className="text-sm text-white mt-3 leading-relaxed">Socratic seminars, labs, book talks, and peer collaboration</p>
              </div>
              <div className="sm:rounded-t-xl bg-[#c3c3e2] text-black p-5">
                <p className="text-sm font-bold text-black/80">Afternoon</p>
                <p className="text-lg font-bold leading-snug mt-1">Student-directed learning</p>
                <p className="text-sm text-black/85 mt-1">About a 2.5-hour block</p>
                <p className="text-sm text-black mt-3 leading-relaxed">Focused practice, teacher-led skill workshops, and one-on-one mentor conferences</p>
              </div>
            </div>
            <div className="relative mt-1.5 rounded-b-xl bg-teal/20 px-5 py-4" aria-hidden="true">
              <div className="flex items-center justify-between mb-2">
                <span className="w-4 h-4 rounded-full bg-teal" />
                <span className="w-4 h-4 rounded-full bg-teal" />
                <span className="w-4 h-4 rounded-full bg-teal" />
              </div>
              <p className="text-base font-bold text-teal-ink">Mentoring, all day</p>
              <p className="text-sm text-black leading-relaxed">
                Morning launch, midday goal setting, and end-of-day reflection, anchored in each
                student&rsquo;s learning plan
              </p>
            </div>
            <ul className="flex mt-5 gap-4 text-xs text-black" aria-hidden="true">
              <li className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo" />Academics</li>
              <li className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal" />Mentoring</li>
            </ul>
          </figure>

          <div className="mt-6 bg-white rounded-[1.5rem] p-6 md:p-8">
            <p className="text-base font-bold text-black mb-5">How student ownership grows</p>
            {/* Rising steps on wider screens; growing bars on phones */}
            <ol className="hidden sm:grid grid-cols-4 gap-3 items-end" aria-label="How student ownership grows">
              {progression.map((p) => (
                <li key={p.label} className="flex flex-col">
                  <span className={`${p.h} ${p.fill} rounded-t-lg`} aria-hidden="true" />
                  <span className="text-sm font-bold text-black mt-2 leading-snug">{p.label}</span>
                </li>
              ))}
            </ol>
            <ol className="sm:hidden space-y-3" aria-label="How student ownership grows">
              {progression.map((p) => (
                <li key={p.label}>
                  <span className="text-sm font-bold text-black">{p.label}</span>
                  <span className={`block h-4 mt-1 rounded-r-md ${p.w} ${p.fill}`} aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </Row>

        <Row
          title="Learning As We Go"
          intro={
            <>
              <p>
                Sierra keeps checking what we built against what students experience, and changes course
                with them.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <LoopIcon className="w-14 h-14 text-indigo shrink-0" />
                <ol className="text-base text-black space-y-1" aria-label="A three-step loop that repeats">
                  {loop.map((l) => (
                    <li key={l.step}>
                      <span className="font-bold text-indigo">{l.step}</span>
                      {l.desc && <span>: {l.desc.charAt(0).toLowerCase() + l.desc.slice(1)}</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </>
          }
        >
          <div className="grid md:grid-cols-2 gap-5">
            {examples.map((e) => (
              <article key={e.title} className="bg-white rounded-[1.5rem] p-6 md:p-7">
                <h4 className="text-xl font-bold text-indigo mb-5">{e.title}</h4>
                <p className="text-sm font-bold text-black/75 mb-1">What we heard</p>
                <p className="text-base text-black leading-relaxed mb-5 pb-5 border-b border-black/10">{e.heard}</p>
                <p className="text-sm font-bold text-black/75 mb-1">What we changed</p>
                <p className="text-base text-black leading-relaxed">{e.changed}</p>
              </article>
            ))}
          </div>
        </Row>

        <Row
          title="How We’ll Know It’s Working"
          intro={
            <>
              <p>The first year of evidence looks at five things.</p>
              <p>
                Winter MAP Growth results are the early signal. If they show slower growth than peers, we
                adjust. If they show faster growth, we build on what&rsquo;s working. The LEAP survey
                gives us regular student feedback along the way.
              </p>
            </>
          }
        >
          <ul className="bg-white rounded-[1.5rem] px-6 md:px-8 divide-y divide-black/10">
            {measures.map((m) => (
              <li key={m.label} className="grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-6 py-5">
                <p className="text-lg font-bold text-indigo">{m.label}</p>
                <p className="text-base text-black leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ul>
        </Row>
      </div>
    </section>
  )
}
