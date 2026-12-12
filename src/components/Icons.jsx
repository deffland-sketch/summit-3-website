/*
 * Line icons for the main page (Dec 11, 2026 design pass). One stroke weight, round
 * caps, drawn on a 48 by 48 grid, colored with currentColor so each section sets the
 * color. Decorative: every icon sits next to its text label and is aria-hidden.
 */

function Svg({ children, className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

// Knowledge: an open book
export const BookIcon = (p) => (
  <Svg {...p}>
    <path d="M24 13c-4-3-10-4-17-3v25c7-1 13 0 17 3 4-3 10-4 17-3V10c-7-1-13 0-17 3z" />
    <path d="M24 13v25" />
  </Svg>
)

// Skills: two speech bubbles, communication and collaboration
export const TalkIcon = (p) => (
  <Svg {...p}>
    <path d="M6 10h22v15H15l-6 5v-5H6z" />
    <path d="M32 18h10v15h-3v5l-6-5H20v-4" />
  </Svg>
)

// Habits: a loop that keeps going
export const LoopIcon = (p) => (
  <Svg {...p}>
    <path d="M38 22a14 14 0 1 0-3 11" />
    <path d="M39 12v10H29" />
  </Svg>
)

// A viable pathway: a path to a flag
export const PathIcon = (p) => (
  <Svg {...p}>
    <path d="M8 41c8 0 8-9 16-9s6-9 14-9" />
    <path d="M36 23V7" />
    <path d="M36 7h8l-3 4 3 4h-8" />
    <circle cx="8" cy="41" r="2" />
  </Svg>
)

// Time: a clock
export const ClockIcon = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="17" />
    <path d="M24 14v10l7 5" />
  </Svg>
)

// People: two adults
export const PeopleIcon = (p) => (
  <Svg {...p}>
    <circle cx="17" cy="16" r="6" />
    <path d="M6 40c0-7 5-12 11-12s11 5 11 12" />
    <circle cx="33" cy="18" r="5" />
    <path d="M30 29c1-1 2-1 3-1 5 0 9 4 9 10" />
  </Svg>
)

// Technology: connected nodes
export const NetworkIcon = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="5" />
    <circle cx="10" cy="11" r="4" />
    <circle cx="38" cy="11" r="4" />
    <circle cx="10" cy="37" r="4" />
    <circle cx="38" cy="37" r="4" />
    <path d="M13 14l7 7M35 14l-7 7M13 34l7-7M35 34l-7-7" />
  </Svg>
)

// Learning experiences curated with each student: a student with choices around them
export const CurateIcon = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="5" />
    <circle cx="24" cy="7" r="3" />
    <circle cx="41" cy="24" r="3" />
    <circle cx="24" cy="41" r="3" />
    <circle cx="7" cy="24" r="3" />
    <path d="M24 10v9M38 24h-9M24 38v-9M10 24h9" />
  </Svg>
)

// A schedule that changes: a calendar with a moved block
export const CalendarIcon = (p) => (
  <Svg {...p}>
    <rect x="7" y="10" width="34" height="31" rx="3" />
    <path d="M7 18h34M16 6v8M32 6v8" />
    <path d="M14 26h8v8h-8z" />
    <path d="M30 27l4 4-4 4" />
  </Svg>
)

// The outcomes: a target
export const TargetIcon = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="10" />
    <circle cx="24" cy="24" r="3" />
  </Svg>
)
