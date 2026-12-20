import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

import emmanuelPortrait from "@/assets/emmanuel-portrait.webp";
import Highlight from "@/components/Highlight";
import { pillDark, textLink } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { reveal } from "@/lib/motion";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Opesco12",
    icon: <Github size={20} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "X",
    href: "https://x.com/Opesco123",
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
    icon: <Linkedin size={20} strokeWidth={1.8} aria-hidden="true" />,
  },
];

const About = () => {
  return (
    <>
      <section className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:py-32">
        <motion.div
          className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <div>
            <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium leading-[1.18] tracking-[-0.025em] text-ink">
              <span className="mb-6 block text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight tracking-[-0.02em] text-slate">
                Hi, I’m <span className="font-normal text-ink italic">Emmanuel</span>,
              </span>
              I build web and mobile apps for{" "}
              <Highlight>investment and fintech teams</Highlight>.
            </h1>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="mailto:oyelekemmanuel@gmail.com"
                className={cn(pillDark, "px-6 py-3 text-base")}
              >
                Email me
              </a>
              <a href="#projects" className={textLink}>
                See my work
              </a>
            </div>

            <div
              className="mt-8 flex items-center gap-2"
              aria-label="Social links"
            >
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors duration-200 hover:text-slate"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <img
            src={emmanuelPortrait}
            alt="Portrait of Emmanuel Oyeleke"
            width={800}
            height={800}
            fetchPriority="high"
            decoding="async"
            className="aspect-square w-full max-w-sm rounded-md object-cover lg:max-w-none"
          />
        </motion.div>
      </section>

      <section
        id="about"
        className="scroll-mt-[84px] border-t border-line bg-surface px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-x-16 md:gap-y-10">
          <motion.h2
            {...reveal()}
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
          >
            Developer by day, chess player and keyboardist after hours.
          </motion.h2>
          <motion.p
            {...reveal(0.08)}
            className="max-w-[65ch] text-lg leading-relaxed text-slate md:col-start-2 md:row-start-2"
          >
            I’m a software developer who turns product ideas into working web
            and mobile applications. I’m based in Lagos, and I’ve been building
            for four years. When I’m not coding, you’ll usually find me at a
            chessboard or playing the keyboard.
          </motion.p>
        </div>
      </section>
    </>
  );
};

export default About;
