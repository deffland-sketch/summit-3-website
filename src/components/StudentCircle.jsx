import { brand, ink } from '../palette'
import { Character } from './SummitCharacters'
import { ELEMENTS } from '../elements'

/*
 * The model as a circle around one student, matching slide 10 of the source of truth deck
 * (public/model/student-center.png is the slide's version). The three parts of the
 * foundation are solid quadrants in their element colors; Experiences Beyond School is a
 * pale quadrant with a dashed edge, open by design. Every quadrant carries its label, so
 * color is never the only signal.
 */

const S = 320
const C = S / 2
const R = 152
const r = 64
const GAP = 4

function quarter(a1, a2, dx, dy) {
  const p = (rad, a) => [C + dx + rad * Math.cos((a * Math.PI) / 180), C + dy + rad * Math.sin((a * Math.PI) / 180)]
  const [o1, o2, i2, i1] = [p(R, a1), p(R, a2), p(r, a2), p(r, a1)]
  const f = (n) => n.toFixed(1)
  return `M${f(o1[0])} ${f(o1[1])} A${R} ${R} 0 0 1 ${f(o2[0])} ${f(o2[1])} L${f(i2[0])} ${f(i2[1])} A${r} ${r} 0 0 0 ${f(i1[0])} ${f(i1[1])}Z`
}

const OFF = 74
const quadrants = [
  { key: 'academic', a: [180, 270], dx: -GAP, dy: -GAP, fill: brand.indigo, text: ELEMENTS.academic.onFill, lines: ['Academics'] },
  { key: 'ccl', a: [270, 360], dx: GAP, dy: -GAP, fill: brand.orange, text: ELEMENTS.ccl.onFill, lines: ['Career-', 'Connected', 'Learning'] },
  { key: 'mentoring', a: [90, 180], dx: -GAP, dy: GAP, fill: brand.teal, text: ELEMENTS.mentoring.onFill, lines: ['Mentoring'] },
  { key: 'beyond', a: [0, 90], dx: GAP, dy: GAP, fill: '#ebf5f0', text: ink.teal, dashed: true, lines: ['Experiences', 'Beyond', 'School'] },
]

export default function StudentCircle({ className = '' }) {
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      className={className}
      role="img"
      aria-labelledby="student-circle-title"
    >
      <title id="student-circle-title">
        A student at the center, surrounded by academics, mentoring, and career-connected
        learning, the foundation every student is guaranteed, and by experiences beyond school,
        drawn open because anything that supports a student&rsquo;s outcomes counts.
      </title>
      {quadrants.map((q) => (
        <path
          key={q.key}
          d={quarter(q.a[0], q.a[1], q.dx, q.dy)}
          fill={q.fill}
          stroke={q.dashed ? brand.teal : 'none'}
          strokeWidth={q.dashed ? 2 : 0}
          strokeDasharray={q.dashed ? '7 5' : undefined}
        />
      ))}
      {quadrants.map((q) => {
        const sx = q.a[0] === 180 || q.a[0] === 90 ? -1 : 1
        const sy = q.a[0] === 180 || q.a[0] === 270 ? -1 : 1
        const x = C + q.dx + sx * OFF
        const y = C + q.dy + sy * OFF - ((q.lines.length - 1) * 13) / 2
        return (
          <text key={`${q.key}-l`} x={x} y={y} textAnchor="middle" dominantBaseline="central" fill={q.text} fontSize="12.5" fontWeight="700">
            {q.lines.map((ln, i) => (
              <tspan key={ln} x={x} dy={i === 0 ? 0 : 13}>{ln}</tspan>
            ))}
          </text>
        )
      })}
      <circle cx={C} cy={C} r={r - GAP - 2} fill="#ffffff" stroke={brand.indigo} strokeWidth="1.5" />
      <ellipse cx={C} cy={C + 40} rx="30" ry="5" fill={brand.peach} opacity="0.6" />
      <Character preset={0} x={C} y={C - 2} scale={1.75} />
    </svg>
  )
}
