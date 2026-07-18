import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaArrowDown } from 'react-icons/fa'

const ROLES = ['Associate Software Engineer', 'Full-Stack Developer', 'Java Enthusiast']

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 pb-16 sm:px-8"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-[#eab308]/20 blur-[100px]" />
      <div className="animation-delay-2000 pointer-events-none absolute right-0 top-1/3 h-80 w-80 animate-blob rounded-full bg-[#d4af37]/10 blur-[110px]" />
      <div className="animation-delay-4000 pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 animate-blob rounded-full bg-[#eab308]/10 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 text-center md:order-1 md:text-left"
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eab308]/30 bg-[#eab308]/5 px-4 py-1.5 text-sm text-[#eab308]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#eab308]" />
            Available for opportunities
          </p>

          <h2 className="text-lg text-zinc-400 sm:text-xl">Hi, I'm</h2>
          <h1 className="mt-1 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Tharun Vijay S
          </h1>

          <div className="mt-3 h-9 sm:h-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-display text-xl font-semibold text-gold-gradient sm:text-2xl"
              >
                {ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-zinc-400 md:mx-0">
            An <span className="font-semibold text-[#eab308]">Associate Software Engineer</span> at Solvemind
            Solutions and Technologies Pvt Ltd, Chennai, with a strong foundation in Java (OOPs) and full-stack
            web technologies. Passionate about building efficient, scalable solutions and continuously learning
            new technologies.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="./RESUME_ATS.pdf"
              className="rounded-full bg-[#eab308] px-6 py-3 text-sm font-semibold text-black shadow-[0_0_25px_rgba(234,179,8,0.35)] transition-transform hover:scale-105 active:scale-95"
            >
              See Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="rounded-full border border-[#eab308]/50 px-6 py-3 text-sm font-semibold text-[#eab308] transition-colors hover:bg-[#eab308]/10"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4 md:justify-start">
            <a href="https://www.linkedin.com/in/tharunvijay011" target="_blank" rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:border-[#eab308]/50 hover:text-[#eab308]">
              <FaLinkedin size={17} />
            </a>
            <a href="mailto:tharunrust@gmail.com"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:border-[#eab308]/50 hover:text-[#eab308]">
              <FaEnvelope size={16} />
            </a>
            <a href="#" onClick={(e) => e.preventDefault()}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:border-[#eab308]/50 hover:text-[#eab308]">
              <FaGithub size={17} />
            </a>
          </div>
        </motion.div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#eab308]/40 via-[#d4af37]/10 to-transparent blur-2xl" />
            <div className="relative h-56 w-56 overflow-hidden rounded-[2rem] border border-[#eab308]/40 shadow-[0_0_50px_rgba(234,179,8,0.2)] sm:h-72 sm:w-72">
              <img src="profile.jpeg" alt="Tharun Vijay S" className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-zinc-500 hover:text-[#eab308] sm:block"
        aria-label="Scroll to About"
      >
        <FaArrowDown size={18} />
      </motion.a>
    </div>
  )
}

export default Hero
