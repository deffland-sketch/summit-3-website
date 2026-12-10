import { Character } from './SummitCharacters'

/*
 * Shared outcomes, learning experiences curated with each student: the site version of slide 9 of the
 * source of truth deck (Cady, Dec 3, 2026). Each student sits at the center; learning
 * experiences surround them on campus and in the community, with caring adult guidance spanning both (Dan, Dec 3: the floor every student is guaranteed).
 * The two settings are soft background tints labeled in text (place, not a part of the
 * model), so color is never the only signal. Stacks to one column on small screens.
 */

const onCampus = ['Lab and maker experiences', 'Tutoring and practice', 'Counseling and wellness', 'Athletics and arts']
const inCommunity = ['College courses', 'Internships and work-based learning', 'Community projects']

function Chip({ children }) {
  return (
    <li className="bg-white rounded-full border border-black/12 px-4 py-2 text-sm font-bold text-black/80 text-center leading-snug">
      {children}
    </li>
  )
}

export default function ModelVisual() {
  return (
    <figure className="mx-auto max-w-5xl">
      <figcaption className="sr-only">
        Each student at the center. Caring adult guidance spans everything. On campus: lab and maker
        experiences, tutoring and practice, counseling and wellness, athletics and arts. In the
        community: college courses, internships and work-based learning, and community projects.
      </figcaption>
      <div className="flex justify-center mb-4">
        <span className="bg-white rounded-full border-2 border-indigo px-5 py-2 text-sm font-bold text-indigo">
          Caring adult guidance, across everything
        </span>
      </div>
      <div className="grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 md:gap-0">
        <div className="rounded-[2.5rem] bg-mint border border-teal/25 px-6 py-7 md:pr-16">
          <h3 className="text-lg font-bold text-teal-ink mb-1">On Campus</h3>
          <p className="text-sm text-black/70 leading-relaxed mb-4">
            A dynamic learning environment with flexible time, spaces, and people.
          </p>
          <ul className="grid gap-2">
            {onCampus.map((x) => <Chip key={x}>{x}</Chip>)}
          </ul>
        </div>

        <div className="order-first md:order-none flex justify-center md:-mx-10 relative z-10">
          <div className="w-40 h-40 md:w-44 md:h-44 rounded-full bg-white border-4 border-indigo flex flex-col items-center justify-center shadow-none">
            <svg viewBox="0 0 120 100" className="w-24 h-20" aria-hidden="true">
              <ellipse cx="60" cy="92" rx="26" ry="5" fill="#ffd2b4" opacity="0.7" />
              <Character preset={0} x={60} y={48} scale={1.7} />
            </svg>
            <p className="text-sm font-bold text-indigo mt-1">Each Student</p>
          </div>
        </div>

        <div className="rounded-[2.5rem] bg-peach/25 border border-orange/30 px-6 py-7 md:pl-16">
          <h3 className="text-lg font-bold text-orange-ink mb-1">In Community</h3>
          <p className="text-sm text-black/70 leading-relaxed mb-4">
            Real-world learning with partners in workplaces, colleges, and our broader community.
          </p>
          <ul className="grid gap-2">
            {inCommunity.map((x) => <Chip key={x}>{x}</Chip>)}
          </ul>
        </div>
      </div>
    </figure>
  )
}
