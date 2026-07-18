import { FaGraduationCap } from 'react-icons/fa'
import Reveal from './Reveal'

const education = [
  {
    degree: 'B.Sc Computer Science',
    place: 'Shanmuga Industries Arts & Science College, Thiruvannamalai',
  },
  {
    degree: 'Java Full Stack Course',
    place: 'Softlogic Systems, Chennai',
  },
  {
    degree: 'High School',
    place: 'Mount Saint Joseph Matric Higher Sec School, Thiruvannamalai',
  },
]

const About = () => {
  return (
    <section id="about" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">Get to know me</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">About Me</h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-5">
          <Reveal className="md:col-span-2" delay={0.05}>
            <div className="glass h-full rounded-2xl p-7 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#eab308]">Summary</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
                I'm a Computer Science graduate working as an Associate Software Engineer, focused on
                building full-stack web applications using Java and modern frontend technologies. I enjoy
                creating efficient, scalable solutions and continuously improving my skills.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={0.15}>
            <div className="glass h-full rounded-2xl p-7 sm:p-8">
              <h3 className="mb-5 font-display text-lg font-semibold text-[#eab308]">Education</h3>
              <div className="space-y-5">
                {education.map((e, i) => (
                  <div key={e.degree} className="relative flex gap-4 pb-5 last:pb-0">
                    {i !== education.length - 1 && (
                      <span className="absolute left-[15px] top-9 h-full w-px bg-[#eab308]/20" />
                    )}
                    <div className="z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#eab308]/40 bg-[#0a0a0c] text-[#eab308]">
                      <FaGraduationCap size={14} />
                    </div>
                    <div>
                      <h4 className="font-medium text-zinc-100">{e.degree}</h4>
                      <p className="text-sm text-zinc-500">{e.place}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default About
