import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

import emmanuelPortrait from "@/assets/emmanuel-portrait.png";
import Highlight from "@/components/Highlight";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Opesco12",
    external: true,
    icon: (
      <Github
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    ),
  },
  {
    label: "X",
    href: "https://x.com/Opesco123",
    external: true,
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] fill-current"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.967 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emmanuel-oyeleke-330469320/",
    external: true,
    icon: (
      <Linkedin
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    ),
  },
  {
    label: "Email",
    href: "mailto:oyelekemmanuel@gmail.com",
    external: false,
    icon: (
      <Mail
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    ),
  },
];

const About = () => {
  return (
    <>
      <section className="bg-cream px-5 py-16 sm:px-8 md:py-24 lg:py-32">
        <motion.div
          className="mx-auto w-full max-w-6xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink">
            I build web and mobile apps for{" "}
            <Highlight>investment and fintech teams</Highlight>.
          </h1>

          <p className="mt-8 max-w-[65ch] text-lg leading-relaxed text-slate md:text-xl">
            Most recently: Pathway Asset Management’s investor portal and its
            app on the App Store and Google Play.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="mailto:oyelekemmanuel@gmail.com"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-night px-6 py-3 text-base font-medium text-cream transition-colors duration-200 hover:bg-navy active:bg-ink"
            >
              Email me
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center text-base font-medium text-ink underline decoration-ink underline-offset-4 transition-colors duration-200 hover:text-slate hover:decoration-slate"
            >
              See my work
            </a>
          </div>

          <div
            className="mt-8 flex items-center gap-2"
            aria-label="Social links"
          >
            {socialLinks.map(({ label, href, external, icon }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-[8px] text-ink transition-colors duration-200 hover:text-slate"
              >
                {icon}
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="about"
        className="bg-surface px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <img
            src={emmanuelPortrait}
            alt="Portrait of Emmanuel Oyeleke"
            width={640}
            height={640}
            className="aspect-square w-full rounded-[16px] object-cover"
          />

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
            >
              Developer by day, chess player and keyboardist after hours.
            </motion.h2>
            <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-slate">
              I’m a software developer who turns product ideas into working web
              and mobile applications. When I’m not coding, you’ll usually find
              me at a chessboard or playing the keyboard.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
