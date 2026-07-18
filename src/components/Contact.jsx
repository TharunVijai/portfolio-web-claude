import { useState } from 'react'
import emailjs from 'emailjs-com'
import Snackbar from '@mui/material/Snackbar'
import MuiAlert from '@mui/material/Alert'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal'

const Alert = (props) => <MuiAlert elevation={6} variant="filled" {...props} />

const contactInfo = [
  { icon: <FaEnvelope />, label: 'tharunrust@gmail.com', href: 'mailto:tharunrust@gmail.com' },
  { icon: <FaPhoneAlt />, label: '8754246207', href: 'tel:8754246207' },
  { icon: <FaMapMarkerAlt />, label: 'Chennai, India', href: null },
  { icon: <FaLinkedin />, label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/tharunvijay011' },
]

const Contact = () => {
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' })

  const closeToast = () => setToast((t) => ({ ...t, open: false }))

  const sendEmail = (e) => {
    e.preventDefault()
    setSending(true)

    emailjs.sendForm(
      'service_emailtharun',
      'template_ak0i3jf',
      e.target,
      'zne72VTSa0oFz3AmS'
    ).then(
      () => {
        setToast({ open: true, severity: 'success', message: 'Message sent successfully!' })
        setSending(false)
      },
      () => {
        setToast({ open: true, severity: 'error', message: 'Something went wrong. Please try again.' })
        setSending(false)
      }
    )

    e.target.reset()
  }

  return (
    <section id="contact" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#eab308]">Let's talk</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-white sm:text-4xl">Contact</h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-5">
          <Reveal className="md:col-span-2" delay={0.05}>
            <div className="glass flex h-full flex-col gap-5 rounded-2xl p-7 sm:p-8">
              <p className="text-sm leading-relaxed text-zinc-400">
                Have an opportunity, project, or just want to say hi? My inbox is always open.
              </p>
              {contactInfo.map((c) => {
                const Wrapper = c.href ? 'a' : 'div'
                return (
                  <Wrapper
                    key={c.label}
                    {...(c.href ? { href: c.href, target: c.href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}
                    className="flex items-center gap-3.5 text-zinc-300 transition-transform hover:translate-x-1"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#eab308]/40 text-[#eab308]">
                      {c.icon}
                    </span>
                    <span className="text-sm sm:text-base">{c.label}</span>
                  </Wrapper>
                )
              })}
            </div>
          </Reveal>

          <Reveal className="md:col-span-3" delay={0.15}>
            <form onSubmit={sendEmail} className="glass flex h-full flex-col gap-4 rounded-2xl p-7 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-[#eab308]">Quick Message</h3>

              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                required
                className="rounded-xl border border-[#8e7100]/60 bg-transparent px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-[#facc15]"
              />
              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                required
                className="rounded-xl border border-[#8e7100]/60 bg-transparent px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-[#facc15]"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={5}
                className="resize-none rounded-xl border border-[#8e7100]/60 bg-transparent px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-[#facc15]"
              />

              <button
                type="submit"
                disabled={sending}
                className="mt-1 rounded-xl bg-[#eab308] py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
              >
                {sending ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <Snackbar open={toast.open} autoHideDuration={4000} onClose={closeToast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={closeToast} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </section>
  )
}

export default Contact
