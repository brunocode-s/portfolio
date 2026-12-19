import { ArrowDownRight, Download, Mail } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./icons";

const links = [
  {
    href: "https://github.com/brunocode-s",
    label: "GitHub",
    Icon: Github,
    external: true,
  },
  {
    href: "https://linkedin.com/in/bruno-alain-269143266",
    label: "LinkedIn",
    Icon: Linkedin,
    external: true,
  },
  {
    href: "mailto:alainbrunoofficial@gmail.com",
    label: "Email",
    Icon: Mail,
    external: false,
  },
];

const Hero = () => {
  return (
    <section className="relative flex min-h-svh items-end pb-14 pt-32 md:pb-20">
      <div className="wrap">
        <p className="eyebrow rise flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to remote roles · Ibadan, Nigeria
        </p>

        <h1 className="rise mt-6 max-w-5xl font-display text-[clamp(2.75rem,8.5vw,7rem)] leading-[0.95] tracking-tight [animation-delay:80ms]">
          I build fast, considered interfaces for the{" "}
          <em className="text-accent">web</em> and{" "}
          <em className="text-accent">mobile</em>.
        </h1>

        <div className="rise mt-10 grid gap-10 [animation-delay:160ms] md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-mute">
            I&apos;m Alain, a front-end developer working with React, Next.js,
            TypeScript and Expo. Right now I&apos;m shipping the Loftspace
            dashboard and the Chord payments app at Tripplex Technologies.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-colors hover:bg-accent"
            >
              Get in touch <ArrowDownRight size={18} />
            </a>
            <a
              href="/assets/Alain-Bruno-Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 px-7 py-3.5 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <Download size={18} /> Resume
            </a>
          </div>
        </div>

        <div className="rise mt-14 flex items-center gap-6 border-t border-line pt-6 [animation-delay:240ms]">
          {links.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-mute transition-colors hover:text-accent"
            >
              <Icon size={16} /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
