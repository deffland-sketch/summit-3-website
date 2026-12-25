/**
 * The types of learning experience (restored Dec 2026 from the Nov 13 site). Used by
 * ExperienceTypes (the cards) and LearningScience (one research note per type) on the
 * How It Works page. `in` lists the parts of the model each type shows up in.
 * Science notes are the Nov 13 notes; Reflection, Real-World Experience and Wellbeing
 * also carry one sentence each from the Nov 2026 notes on goals, dual enrollment and
 * developmental relationships.
 */
export const experienceTypes = [
  {
    name: 'Direct Instruction',
    description: 'A knowledgeable adult teaches something specific. A lesson, a demonstration, a worked example, or a lab walkthrough.',
    eg: 'Small-group lesson, science demo, guest expert',
    in: ['academic'],
    science: 'Research on how memory works shows that new concepts stick when an expert breaks them down into manageable pieces, connects them to what students already know, and models their own thinking process. Direct instruction is one of the most well-studied and effective approaches in education, and it works best in smaller groups where the teacher can gauge understanding in real time.',
  },
  {
    name: 'Practice and Feedback',
    description: 'A student practices a specific skill while receiving targeted, timely feedback from someone who can diagnose what’s working.',
    eg: 'Writing conference, tutoring session, skills clinic',
    in: ['academic'],
    science: 'Decades of research show that effective practice happens at the edge of what a student can do: not too easy, not too hard. The critical ingredient is feedback that’s specific, immediate, and actionable. When practice is spaced across days rather than crammed into one session, retention improves dramatically.',
  },
  {
    name: 'Discussion and Dialogue',
    description: 'Students and adults engage in structured conversation about ideas, texts, or problems. The learning happens in the exchange.',
    eg: 'Socratic seminar, reading circle, peer critique',
    in: ['academic'],
    science: 'When students build on each other’s reasoning, they reach deeper understanding than any individual study can produce. Research consistently shows that this kind of interactive engagement is the most powerful mode of learning, and it simultaneously builds the communication and collaboration skills that matter beyond school.',
  },
  {
    name: 'Independent Work and Creation',
    description: 'A student works on their own to produce something: writing, research, a model, a solution. The student makes the decisions.',
    eg: 'Essay, research project, prototype build',
    in: ['academic', 'ccl'],
    science: 'Producing original work requires students to organize, connect, and apply what they know, which deepens understanding far more than reviewing notes or re-reading. Independent work also develops metacognition: the ability to plan, monitor, and adjust your own learning process, one of the strongest predictors of long-term academic success.',
  },
  {
    name: 'Presentation and Performance',
    description: 'A student demonstrates learning to an authentic audience. The stakes are real.',
    eg: 'Exhibition of learning, portfolio defense, speech',
    in: ['ccl', 'academic'],
    science: 'Presenting under real conditions is one of the most powerful ways to consolidate learning. It requires students to retrieve, organize, and communicate their knowledge without scaffolding. It also builds identity: "I am someone who can do this." Employers consistently rank communication, poise, and adaptability among the skills that matter most.',
  },
  {
    name: 'Reflection and Goal Setting',
    description: 'A student steps back to examine their own learning: where they are, where they’re going, what’s working, what to adjust.',
    eg: 'Personalized Learning Plan check-in, goal-setting session, self-assessment',
    in: ['mentoring'],
    science: 'The ability to think about your own thinking (metacognition) is the single strongest predictor of academic achievement. Goals do the most for learning when they are specific, chosen by the learner, and revisited often. Without reflection and goal setting, a personalized pathway is something done to students. With it, students become co-authors of their own trajectory.',
  },
  {
    name: 'Real-World Experience',
    description: 'A student learns by participating in authentic work alongside professionals or community members, in settings beyond the school building.',
    eg: 'Internship, job shadow, Expedition, college course',
    in: ['ccl'],
    science: 'Research on how expertise develops shows that mastery comes from participating in real communities of practice. Real-world experiences build the portfolio that employers and colleges value, and they give students concrete answers to the questions driving their pathway. Research on dual enrollment links college courses in high school to higher rates of college enrollment and completion.',
  },
  {
    name: 'Wellbeing and Community',
    description: 'Time and structure dedicated to physical health, social connection, play, and emotional regulation. A precondition for learning.',
    eg: 'Team sports, eating together, club activities',
    in: ['mentoring'],
    science: 'Cognitive engagement depends on physical and psychological readiness. Students who are hungry, stressed, isolated, or physically restless cannot access the learning in the rest of the day. Research on developmental relationships finds that young people grow most when an adult knows them well and expresses care. Naming this as part of the schedule signals that the model is designed for whole humans.',
  },
]


export const researchCitation = 'These types of learning experience are grounded in research from the science of learning and development: Hendrick & Kirschner, Chi, Kolb, Lave & Wenger, Deci & Ryan, Transcend Education, and Deans for Impact. Each one activates the conditions under which learning is most effective: spaced practice, immediate feedback, students building on each other’s thinking, new knowledge connecting to prior experience, and learner agency.'
