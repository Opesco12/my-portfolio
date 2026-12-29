import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

import emmanuelPortrait from "@/assets/emmanuel-portrait.webp";
import HeroShowcase from "@/components/HeroShowcase";
import Highlight from "@/components/Highlight";
import { pillDark, textLink } from "@/lib/styles";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Opesco12",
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
    icon: (
      <Linkedin
        size={20}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    ),
  },
];

// The first screen: who I am, what I build, and three mobile projects.
const Hero = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:py-24">
      <motion.div
        className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <div>
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium leading-[1.18] tracking-[-0.025em] text-ink">
            <span className="mb-6 flex flex-col items-start gap-4 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight tracking-[-0.02em] text-slate">
              <img
                src={emmanuelPortrait}
                alt=""
                width={112}
                height={112}
                decoding="async"
                className="size-14 shrink-0 rounded-full object-cover sm:size-16"
              />
              <span>
                Hi, I’m{" "}
                <span className="font-normal text-ink italic">Emmanuel</span>,
              </span>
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
            <a
              href="#projects"
              className={textLink}
            >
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

        <HeroShowcase className="lg:-mr-6 lg:w-[calc(100%+1.5rem)] xl:-mr-10 xl:w-[calc(100%+2.5rem)]" />
      </motion.div>
    </section>
  );
};

export default Hero;
