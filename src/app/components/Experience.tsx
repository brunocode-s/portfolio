import { experiences, education } from '../lib/data'

const Experience = () => {
  return (
    <section id="experience" className="section border-t border-line bg-paper-2">
      <div className="wrap">
        <p className="eyebrow mb-4">02 — Experience</p>
        <h2 className="h2 mb-14">Where I&apos;ve worked</h2>

        <div className="divide-y divide-line border-y border-line">
          {experiences.map((exp) => (
            <div key={exp.id} className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10">
              <p className="font-mono text-xs uppercase tracking-widest text-mute md:pt-2">{exp.duration}</p>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl">{exp.position}</h3>
                <p className="mt-1 text-mute">{exp.company}</p>
                <ul className="mt-5 space-y-2.5 leading-relaxed">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10">
            <p className="font-mono text-xs uppercase tracking-widest text-mute md:pt-2">Education</p>
            <div>
              <h3 className="font-display text-2xl sm:text-3xl">{education.degree}</h3>
              <p className="mt-1 text-mute">{education.school}</p>
              <ul className="mt-5 space-y-2.5 leading-relaxed">
                {education.details.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
