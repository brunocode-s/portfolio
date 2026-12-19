import { projects } from "../lib/data";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon as Github } from "./icons";
import LivePreview from "./LivePreview";

const Projects = () => {
  return (
    <section id="work" className="section border-t border-line">
      <div className="wrap">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">01 — Selected work</p>
            <h2 className="h2">Things I&apos;ve built</h2>
          </div>
          <p className="max-w-sm text-mute">
            Client work, products I ship at my day job, and a few experiments I couldn&apos;t leave alone.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.id} className={`group ${i === 0 ? "md:col-span-2" : ""}`}>
              {i === 0 ? (
                <div className="grid gap-8 rounded-3xl bg-ink p-7 text-paper sm:p-10 md:grid-cols-[1.1fr_1fr] md:items-center">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      Featured · {p.kind}
                    </p>
                    <h3 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">{p.title}</h3>
                    <p className="mt-5 leading-relaxed text-paper/70">{p.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.technologies.map((t) => (
                        <li key={t} className="rounded-full border border-paper/20 px-3 py-1 font-mono text-[11px] text-paper/70">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative mx-auto hidden aspect-[9/16] w-full max-w-[220px] rounded-[2rem] border border-paper/15 bg-gradient-to-b from-paper/10 to-transparent p-4 md:block">
                    <div className="flex h-full flex-col justify-between rounded-[1.4rem] bg-paper/5 p-5">
                      <p className="font-display text-3xl">chord</p>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">Wallet balance</p>
                        <p className="mt-1 font-display text-3xl text-accent">₦ ••••••</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="overflow-hidden rounded-2xl border border-line bg-paper-2">
                    {p.liveUrl ? (
                      <LivePreview url={p.liveUrl} title={p.title} />
                    ) : (
                      <div className="flex aspect-[8/5] items-end p-6">
                        <span className="font-display text-7xl leading-none text-ink/10">{String(i).padStart(2, "0")}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-3xl">{p.title}</h3>
                    <span className="eyebrow shrink-0">{p.kind}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-mute">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.technologies.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                  {(p.githubUrl || p.liveUrl) && (
                    <div className="mt-5 flex gap-6 text-sm font-medium">
                      {p.liveUrl && (
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:text-accent hover:underline">
                          Live site <ArrowUpRight size={16} />
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-accent hover:underline">
                          <Github size={15} /> Code
                        </a>
                      )}
                    </div>
                  )}
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
