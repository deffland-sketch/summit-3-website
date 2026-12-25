import { motion } from 'framer-motion'
import { ElementTag } from './ElementTag'
import { experienceTypes as types } from '../experienceTypes'

/*
 * The types of learning experience, restored on the How It Works page
 * (Dec 2026) as a concrete taxonomy, held on its own branch until Cady asks for
 * it; data lives in src/experienceTypes.js. Names, descriptions and examples come from the Nov 13 version
 * (LearningExperiences.jsx at 753cb71). The old per-type colors are gone: color
 * on the site means a part of the model, so the cards use a neutral accent and
 * each one tags the parts of the model it shows up in.
 */

export default function ExperienceTypes() {
  return (
    <section className="py-24 md:py-32 px-6 bg-mint" id="experience-types" aria-labelledby="experience-types-heading">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="experience-types-heading" className="text-4xl md:text-5xl font-bold text-indigo leading-[1.08] mb-6">
            Types of Learning Experiences
          </h2>
          <p className="text-lg md:text-xl text-black/80 leading-relaxed">
            Every learning experience a student has, on campus or in the community, is one of these types.
            Each type works in any subject, and a student&rsquo;s week mixes them in the amounts that student
            needs. Some types show up in more than one part of the model.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {types.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
              className="bg-white rounded-xl border border-black/8 border-t-4 border-t-black/25 p-5 flex flex-col"
            >
              <h3 className="text-lg font-bold text-indigo leading-tight mb-2">{t.name}</h3>
              <p className="text-sm text-black leading-relaxed mb-3">{t.description}</p>
              <p className="text-sm text-black/70 leading-snug mb-4 flex-1">
                <span className="font-bold text-black/80">For example: </span>
                {t.eg}
              </p>
              <div className="border-t border-black/8 pt-3">
                <p className="text-xs text-black/60 mb-1.5">Shows up in:</p>
                <ul className="flex flex-col gap-1">
                  {t.in.map((k) => (
                    <li key={k}>
                      <ElementTag element={k} size="xs" />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
