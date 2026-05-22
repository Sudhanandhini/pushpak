import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useReveal } from '../components/useReveal'

const contactDetails = [
  {
    icon: '📍',
    label: 'Address',
    value: 'No-4,1st Floor, Sai Sumukha Sterling Building, Dasarahalli Main Road, Hebbal, Banglore-560024',
    link: null,
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '9743073173',
    link: 'tel:9743073173',
  },
  {
    icon: '✉',
    label: 'Email (Karthik)',
    value: 'karthik@pushpakassociates.in',
    link: 'mailto:karthik@pushpakassociates.in',
  },
  {
    icon: '✉',
    label: 'Email (Venu)',
    value: 'venu@pushpakassociates.in',
    link: 'mailto:venu@pushpakassociates.in',
  },
  // {
  //   icon: '🌐',
  //   label: 'Website',
  //   value: 'www.pushpakassociates.in',
  //   link: 'https://www.pushpakassociates.in',
  // },
  {
    icon: '🧾',
    label: 'GSTIN',
    value: '29AFLPY5521J1ZR',
    link: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const ref1 = useReveal()
  const ref2 = useReveal()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <main>
      <PageHero
        title="Contact Us"
        subtitle="Reach out to discuss your project requirements. We'd love to hear from you."
      />

      {/* ── Row 1: Contact Details + Form ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <div ref={ref1} className="reveal">
            <p className="text-[#f2854a] font-body text-[12px] tracking-[0.25em] uppercase mb-2">Get in Touch</p>
            <h2 className="section-title font-display font-bold text-[#3d4a56] text-3xl md:text-4xl mb-6">
              Let's Build Something Together
            </h2>
            <p className="text-[#697687] text-[15px] leading-relaxed mb-8">
              Whether you have a project in mind or want to learn more about our services,
              our team is ready to assist. Contact us via any of the channels below.
            </p>

            <div className="space-y-5">
              {contactDetails.map(({ icon, label, value, link }) => (
                <div key={label} className="flex gap-4 items-start group">
                  <div className="w-11 h-11 rounded-full bg-[#f2854a]/10 flex items-center justify-center shrink-0 group-hover:bg-[#f2854a] transition-colors duration-300 text-xl">
                    {icon}
                  </div>
                  <div>
                    <div className="text-[11px] tracking-widest uppercase font-body text-[#f2854a] mb-0.5">{label}</div>
                    {link ? (
                      <a
                        href={link}
                        target={link.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-[#3d4a56] font-body text-[14.5px] hover:text-[#f2854a] transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="text-[#3d4a56] font-body text-[14.5px]">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div ref={ref2} className="reveal" style={{ transitionDelay: '150ms' }}>
            <div className="bg-[#f7f8f9] rounded-sm p-8 md:p-10 border border-gray-100 shadow-sm">
              <h3 className="font-display font-semibold text-[#3d4a56] text-[22px] mb-6">
                Send Us a Message
              </h3>

              {sent ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                    ✅
                  </div>
                  <h4 className="font-display font-semibold text-[#3d4a56] text-[20px] mb-2">Thank You!</h4>
                  <p className="text-[#697687] text-[14.5px]">
                    Your message has been received. We'll get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 btn-orange"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[12px] font-body tracking-wider uppercase text-[#697687] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Full Name"
                        className="w-full border border-gray-200 rounded-sm px-4 py-3 text-[14px] font-body text-[#3d4a56] bg-white focus:outline-none focus:border-[#f2854a] transition-colors placeholder-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-body tracking-wider uppercase text-[#697687] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full border border-gray-200 rounded-sm px-4 py-3 text-[14px] font-body text-[#3d4a56] bg-white focus:outline-none focus:border-[#f2854a] transition-colors placeholder-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[12px] font-body tracking-wider uppercase text-[#697687] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full border border-gray-200 rounded-sm px-4 py-3 text-[14px] font-body text-[#3d4a56] bg-white focus:outline-none focus:border-[#f2854a] transition-colors placeholder-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-body tracking-wider uppercase text-[#697687] mb-1.5">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full border border-gray-200 rounded-sm px-4 py-3 text-[14px] font-body text-[#3d4a56] bg-white focus:outline-none focus:border-[#f2854a] transition-colors"
                      >
                        <option value="">Select a topic</option>
                        <option>External Development</option>
                        <option>Fabrication Works</option>
                        <option>MEP Services</option>
                        <option>Irrigation & Landscape</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-body tracking-wider uppercase text-[#697687] mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project requirements..."
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-[14px] font-body text-[#3d4a56] bg-white focus:outline-none focus:border-[#f2854a] transition-colors resize-none placeholder-gray-300"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-orange w-full flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {sending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      'Send Message →'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Row 2: Full-width Map ── */}
      <section className="w-full h-[450px]">
        <iframe
          title="Pushpak Associates Location"
          src="https://maps.google.com/maps?q=Hebbal+Kempapura,+Bangalore+560062&output=embed"
          className="w-full h-full"
          loading="lazy"
          style={{ border: 0, display: 'block' }}
        />
      </section>
    </main>
  )
}
