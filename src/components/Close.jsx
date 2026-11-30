import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * `photo` is only set once a real headshot exists in /public/photos. Pointing at
 * a missing file made the browser fetch the SPA's index.html as an image on every
 * load, fail to decode it, and fall back: so the path stays null until the asset
 * is there and the initials monogram is the intentional default.
 */
const founders = [
  {
    name: 'Cady Ching',
    role: 'Chief Executive Officer',
    photo: null,
    bio: 'Leads Summit Public Schools and the work of Summit’s Next Step. Brings deep operating experience across public school networks and a long track record of moving systems toward what students actually need.',
  },
  {
    name: 'Dan Effland',
    role: 'Chief of Staff and Strategy',
    photo: null,
    bio: 'Works alongside the CEO to set Summit’s strategy and turn it into results, aligning people, priorities, and resources across the network. Oversees development, communications, partnerships, and innovation, and led the design of Summit’s next step as Senior Director of Innovation.',
  },
]

function FounderCard({ founder, delay }) {
  const initials = founder.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-xl p-6 text-left"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-peach/40 shrink-0 relative">
          {founder.photo ? (
            <img
              src={founder.photo}
              alt={`Portrait of ${founder.name}`}
              className="w-full h-full object-cover"
              width={64}
              height={64}
              loading="lazy"
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center text-indigo/70 font-bold text-sm"
              aria-hidden="true"
            >
              {initials}
            </div>
          )}
        </div>
        <div>
          <h4 className="text-lg font-bold text-indigo leading-tight">{founder.name}</h4>
          <p className="text-sm text-teal-ink font-bold">{founder.role}</p>
        </div>
      </div>
      <p className="text-sm text-black/75 leading-relaxed">{founder.bio}</p>
    </motion.div>
  )
}

export default function Close() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      className="py-24 md:py-32 px-6 bg-indigo text-white"
      ref={ref}
      id="invitation"
      aria-labelledby="invitation-heading"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-[1.1]"
        >
          Every student known deeply, challenged academically, and prepared for what comes next.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-5 text-lg text-white/95 leading-relaxed mb-10"
        >
          <p>
            Every student equipped for a fulfilled life, with purposeful work, financial independence,
            strong relationships, community, and health. That's been Summit's vision since 2003, and
            the data shows students are getting there.
          </p>
          <p className="border-l-4 border-orange pl-5">
            Every Summit school already brings mentoring, career-connected learning, and deep
            learning experiences together, and many students already experience them in
            personal and powerful ways. Summit will prove a school model where every choice about
            teaching, learning, time, and resources is aligned to what students need to know, do,
            and become. Proving it takes investment in time, talent, and technology, and partners
            willing to fund the proof point that can move the system.
          </p>
          <p className="font-bold">
            The tools exist. The team is in place. The track record is real. We're inviting you to
            invest in the proof point the field has been waiting for.
          </p>
          <p className="text-xl md:text-2xl font-bold">
            We are preparing students to build the world as it could be.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mb-16"
        >
          <a
            href="mailto:deffland@summitps.org"
            className="inline-block bg-orange text-brown font-bold px-8 py-4 rounded-lg text-lg hover:bg-orange/90 transition-colors"
          >
            Get in touch
          </a>
        </motion.div>

        {/* Founder bios */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="border-t border-white/20 pt-10"
        >
          <p className="text-white/80 font-bold text-sm mb-5">Who's building it</p>
          <div className="grid md:grid-cols-2 gap-5">
            {founders.map((f, i) => (
              <FounderCard key={f.name} founder={f} delay={0.5 + i * 0.1} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 text-center"
        >
          <span className="text-white font-bold text-lg tracking-wide">
            Summit Public Schools
          </span>
        </motion.div>
      </div>
    </section>
  )
}
