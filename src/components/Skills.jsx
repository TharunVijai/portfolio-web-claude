import {
  FaJava,
  FaReact,
  FaGithub,
  FaCss3Alt,
  FaCode,
  FaDatabase,
  FaTools,
  FaLightbulb,
  FaLayerGroup,
} from 'react-icons/fa'
import {
  SiJavascript,
  SiHtml5,
  SiMysql,
  SiSpringboot,
  SiPostman,
  SiVercel,
  SiBootstrap,
} from 'react-icons/si'
import { MdApi } from 'react-icons/md'
import { VscVscode } from 'react-icons/vsc'
import Reveal from './Reveal'

const categories = [
  {
    title: 'Languages',
    icon: <FaCode />,
    span: false,
    items: [
      { label: 'Java', icon: <FaJava color="#f89820" /> },
      { label: 'SQL', icon: <SiMysql color="#00758f" /> },
      { label: 'JavaScript', icon: <SiJavascript color="#f7df1e" /> },
      { label: 'HTML5', icon: <SiHtml5 color="#e34c26" /> },
      { label: 'CSS3', icon: <FaCss3Alt color="#264de4" /> },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    icon: <FaLayerGroup />,
    span: false,
    items: [
      { label: 'React.js', icon: <FaReact color="#61DBFB" /> },
      { label: 'Spring Boot', icon: <SiSpringboot color="#6DB33F" /> },
      { label: 'REST API', icon: <MdApi color="#ff9800" /> },
      { label: 'Bootstrap', icon: <SiBootstrap color="#7952B3" /> },
    ],
  },
  {
    title: 'Database',
    icon: <FaDatabase />,
    span: false,
    items: [{ label: 'MySQL', icon: <SiMysql color="#00758f" /> }],
  },
  {
    title: 'Tools',
    icon: <FaTools />,
    span: false,
    items: [
      { label: 'GitHub', icon: <FaGithub color="#ffffff" /> },
      { label: 'Postman', icon: <SiPostman color="#ff6c37" /> },
      { label: 'VS Code', icon: <VscVscode color="#007ACC" /> },
      { label: 'Maven', icon: <FaTools color="#f59e0b" /> },
      { label: 'Vercel', icon: <SiVercel color="#ffffff" /> },
    ],
  },
  {
    title: 'Core Concepts',
    icon: <FaLightbulb />,
    span: true,
    items: [
      { label: 'OOP' },
      { label: 'Collections Framework' },
      { label: 'MVC Architecture' },
      { label: 'CRUD Operations' },
      { label: 'RESTful API' },
      { label: 'Responsive Design' },
    ],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">What I know</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">
            Skills &amp; Technologies
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {categories.map((cat, i) => (
            <Reveal
              key={cat.title}
              delay={i * 0.08}
              className={cat.span ? 'md:col-span-2' : ''}
            >
              <div className="glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#eab308]/35 bg-[#eab308]/5 text-lg text-[#eab308]">
                    {cat.icon}
                  </div>
                  <h3 className="font-display font-semibold text-[#eab308]">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.items.map((item) => (
                    <span
                      key={item.label}
                      className="flex items-center gap-2 rounded-full border border-[#eab308]/40 bg-white/[0.02] px-3.5 py-2 text-sm font-medium text-zinc-100 transition-all hover:-translate-y-0.5 hover:bg-[#eab308] hover:text-black"
                    >
                      {item.icon}
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
