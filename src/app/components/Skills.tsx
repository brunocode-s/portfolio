import { skills } from '../lib/data'

const Skills = () => {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow mb-4">03 — Toolkit</p>
        <h2 className="h2 mb-14">What I work with</h2>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-4 border-b border-ink pb-3 font-mono text-xs uppercase tracking-[0.18em]">
                {group.category}
              </h3>
              <ul className="space-y-2 text-lg">
                {group.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
