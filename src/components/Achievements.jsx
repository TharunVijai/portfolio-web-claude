import { useRef } from 'react'
import { FaAward, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import Reveal from './Reveal'

const certs = [
  { img: '/sla.jpeg', title: 'Java Full Stack Course', org: 'Softlogic Systems', href: '/sla.pdf' },
  { img: '/IBM.jpeg', title: 'JavaScript IBM Certificate', org: 'IBM', href: '/IBM.pdf' },
  { img: '/udemy.jpeg', title: 'React - Udemy Course', org: 'Udemy', href: '/udemy.pdf' },
  { img: '/coa.jpeg', title: 'Computer on Office Automation', org: 'Department of Technical Education', href: '/coa.pdf' },
  { img: '/typewriting.jpeg', title: 'English Senior Typewriting', org: 'Department of Technical Education', href: '/typewritingfull.jpeg' },
]

const Achievements = () => {
  const trackRef = useRef(null)

  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <section id="achievements" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">Recognitions</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Certifications</h2>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scrollBy(-1)}
                aria-label="Scroll left"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#eab308]/40 text-[#eab308] transition-colors hover:bg-[#eab308] hover:text-black"
              >
                <FaChevronLeft size={14} />
              </button>
              <button
                onClick={() => scrollBy(1)}
                aria-label="Scroll right"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#eab308]/40 text-[#eab308] transition-colors hover:bg-[#eab308] hover:text-black"
              >
                <FaChevronRight size={14} />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {certs.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 0.06}
              className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
            >
              <div className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5">
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-[#eab308] backdrop-blur">
                    <FaAward size={13} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold text-[#eab308]">{c.title}</h3>
                  <p className="mt-1 flex-1 text-sm text-zinc-500">{c.org}</p>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-fit items-center rounded-full border border-[#eab308] px-4 py-1.5 text-sm font-semibold text-[#eab308] transition-colors hover:bg-[#eab308] hover:text-black"
                  >
                    View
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

export default Achievements
