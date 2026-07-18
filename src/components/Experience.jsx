import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import Reveal from './Reveal'

const experiences = [
  {
    role: 'Associate Software Engineer',
    company: 'Solvemind Solutions and Technologies Pvt Ltd',
    location: 'Chennai, India',
    duration: 'June 2026 — Present',
    current: true,
    points: [
      'Working as part of the engineering team building and maintaining full-stack applications.',
      'Collaborating with the team on feature development, code reviews, and day-to-day delivery.',
    ],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">Career</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">Experience</h2>
        </Reveal>

        <div className="relative mt-14 space-y-10 border-l border-[#eab308]/25 pl-8 sm:pl-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.1} className="relative">
              <span className="absolute -left-[41px] top-1 grid h-7 w-7 place-items-center rounded-full border border-[#eab308] bg-[#0a0a0c] text-[#eab308] sm:-left-[49px]">
                <FaBriefcase size={12} />
              </span>

              <div className="glass rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#eab308] sm:text-xl">{exp.role}</h3>
                  {exp.current && (
                    <span className="rounded-full bg-[#eab308]/15 px-2.5 py-0.5 text-xs font-medium text-[#eab308]">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 font-medium text-zinc-200">{exp.company}</p>

                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt className="text-[#eab308]" /> {exp.duration}
                  </span>
                  <span className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-[#eab308]" /> {exp.location}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-zinc-400">
                  {exp.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#eab308]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
