import { FaExternalLinkAlt } from 'react-icons/fa'
import Reveal from './Reveal'

const projectsList = [
  {
    img: 'expensetrackernew.png',
    title: 'Expense Tracker',
    stack: ['React (Vite)', 'Java', 'Spring Boot', 'MySQL'],
    desc: 'A web application to track daily expenses, manage budgets, and monitor spending efficiently.',
  },
  {
    img: 'chatbot.png',
    title: 'SIASC - Chatbot',
    stack: ['Front-End Developer'],
    desc: 'Developed the frontend interface for a chatbot that assists users with queries through an interactive UI.',
  },
  {
    img: 'portfoliopage.png',
    title: 'Portfolio - Web',
    stack: ['React (Vite)', 'HTML5', 'CSS3', 'EmailJS'],
    desc: 'A personal portfolio website to showcase my projects, skills, and contact information with a clean UI.',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">My work</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">Projects</h2>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projectsList.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold text-[#eab308]">{p.title}</h3>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-400">
                        {s}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-zinc-400">{p.desc}</p>

                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#eab308] px-4 py-2 text-sm font-semibold text-[#eab308] transition-colors hover:bg-[#eab308] hover:text-black"
                  >
                    View <FaExternalLinkAlt size={12} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
