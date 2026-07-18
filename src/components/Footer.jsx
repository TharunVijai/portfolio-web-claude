import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#08080a] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} Tharun Vijay S. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://www.linkedin.com/in/tharunvijay011" target="_blank" rel="noreferrer"
            className="text-zinc-500 transition-colors hover:text-[#eab308]">
            <FaLinkedin size={16} />
          </a>
          <a href="mailto:tharunrust@gmail.com" className="text-zinc-500 transition-colors hover:text-[#eab308]">
            <FaEnvelope size={16} />
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} className="text-zinc-500 transition-colors hover:text-[#eab308]">
            <FaGithub size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
