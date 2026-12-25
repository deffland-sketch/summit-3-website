import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import WholeSchool from './components/WholeSchool'
import Educators from './components/Educators'
import Technology from './components/Technology'
import Motivation from './components/Motivation'
import ExperienceTypes from './components/ExperienceTypes'
import LearningScience from './components/LearningScience'
import SiteFooter from './components/SiteFooter'

/**
 * The How It Works page (/how-it-works/): the detail behind the main page.
 * The whole school in a day, educators grouped by model element, the technology stack, and the learning
 * science behind each learning experience. A separate Vite entry, so it is a
 * real page with its own URL and no client-side router.
 */
export default function HowItWorks() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-3 focus:left-3 focus:bg-indigo focus:text-white focus:font-bold focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <Nav page="how" />
        <div className="overflow-x-clip">
          <main id="main">
            <div className="px-6 pt-20 md:pt-28 pb-20 md:pb-24 bg-indigo text-white">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-7">
                  <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.05] mb-6">How It Works</h1>
                  <p className="text-xl text-white/90 leading-relaxed">
                    A day across the whole school, and the educators, technology, motivation, and learning
                    science behind Summit&rsquo;s next step.
                  </p>
                </div>
                <nav aria-label="On this page" className="lg:col-span-5 lg:pt-3">
                  <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {[
                      ['#whole-school', 'The whole school in a day'],
                      ['#educators', 'Educators'],
                      ['#technology', 'Technology'],
                      ['#purpose-to-motivation', 'Motivation'],
                      ['#experience-types', 'Types of learning experiences'],
                      ['#learning-science', 'Learning science'],
                    ].map(([href, label]) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="flex items-center justify-between rounded-xl border-2 border-white/30 px-5 py-3 text-base font-bold text-white hover:bg-white hover:text-indigo transition-colors"
                        >
                          {label}
                          <span aria-hidden="true">&darr;</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
            <WholeSchool />
            <Educators />
            <Technology />
            <Motivation />
            <ExperienceTypes />
            <LearningScience />
          </main>
          <SiteFooter page="how" />
        </div>
      </div>
    </MotionConfig>
  )
}
