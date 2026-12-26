import { motion } from "framer-motion";

import { reveal } from "@/lib/motion";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-[84px] border-t border-line bg-white px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-x-16 md:gap-y-10">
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
  );
};

export default About;
