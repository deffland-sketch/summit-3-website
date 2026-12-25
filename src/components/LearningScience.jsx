import { motion } from 'framer-motion'
import { experienceTypes, researchCitation } from '../experienceTypes'
import { ElementTag } from './ElementTag'

/*
 * The learning science behind each type of learning experience, on the How It Works
 * page: one note per type, in the same order as the ExperienceTypes cards above it,
 * and the research citation line. Neutral accents: the types are not parts of the
 * model, so color appears only in the "shows up in" tags.
 */
export default function LearningScience() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white" id="learning-science" aria-labelledby="learning-science-heading">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <h2 id="learning-science-heading" className="text-4xl md:text-5xl font-bold text-indigo leading-[1.08] mb-6">
            The Learning Science Behind Each Type
          </h2>
        </motion.div>

        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-8">
          {experienceTypes.map((t) => (
            <li key={t.name} className="border-l-2 border-black/20 pl-4">
              <p className="text-lg font-bold text-black mb-1.5">{t.name}</p>
              <p className="text-sm text-black/75 leading-relaxed mb-2">{t.science}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1" aria-label="Shows up in">
                {t.in.map((k) => (
                  <li key={k}>
                    <ElementTag element={k} size="xs" />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-3xl mx-auto text-center text-sm text-black/60 leading-relaxed">{researchCitation}</p>
      </div>
    </section>
  )
}
