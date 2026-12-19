'use client'

import { useState } from 'react'
import { ArrowUpRight, MapPin, Phone } from 'lucide-react'

const EMAIL = 'alainbrunoofficial@gmail.com'

const inputClass =
  'w-full border-0 border-b border-paper/25 bg-transparent px-0 py-3 text-lg text-paper placeholder:text-paper/35 focus:border-accent focus:outline-none focus:ring-0'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  // No backend needed: opens the visitor's mail app with the message filled in.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section bg-ink text-paper">
      <div className="wrap grid gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4 !text-paper/50">05 — Contact</p>
          <h2 className="h2">
            Let&apos;s build something <em className="text-accent">good</em>.
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-flex items-center gap-2 break-all font-display text-2xl underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent sm:text-3xl"
          >
            {EMAIL} <ArrowUpRight className="shrink-0" />
          </a>

          <div className="mt-10 space-y-3 text-paper/70">
            <p className="flex items-center gap-3"><MapPin size={16} /> Ibadan, Nigeria · remote friendly</p>
            <p className="flex flex-wrap items-center gap-x-3">
              <Phone size={16} />
              <a href="tel:+2348164407328" className="hover:text-paper">+234 816 440 7328</a>
              <a href="tel:+2349132172426" className="hover:text-paper">+234 913 217 2426</a>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="eyebrow !text-paper/50">Name</label>
            <input id="name" name="name" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="email" className="eyebrow !text-paper/50">Email</label>
            <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="you@company.com" />
          </div>
          <div>
            <label htmlFor="message" className="eyebrow !text-paper/50">Message</label>
            <textarea id="message" name="message" required rows={4} value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Tell me about the project or role" />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-medium text-white transition-colors hover:bg-paper hover:text-ink sm:w-auto"
          >
            Send message <ArrowUpRight size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
