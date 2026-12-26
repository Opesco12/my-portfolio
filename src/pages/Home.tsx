import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import ProjectCard from "@/components/ProjectCard";
import { textLink } from "@/lib/styles";
import { myProjects } from "@/projects";
import { reveal } from "@/lib/motion";
import { usePageMeta } from "@/lib/usePageMeta";
import { homeMeta } from "@/seo";

const featuredProjects = myProjects.filter((project) => project.featured);

const Home = () => {
  usePageMeta(homeMeta);

  return (
    <main>
      <Hero />

      <section
        id="projects"
        className="scroll-mt-[84px] bg-surface px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <motion.h2
              {...reveal()}
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
            >
              Work I’ve shipped
            </motion.h2>
            <motion.p
              {...reveal(0.08)}
              className="mt-4 max-w-[65ch] text-lg leading-relaxed text-slate"
            >
              Investor portals, mobile apps and storefronts built for clients
              and teams.
            </motion.p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>

          <motion.div {...reveal()} className="mt-12">
            <Link to="/projects" className={textLink}>
              View all projects
            </Link>
          </motion.div>
        </div>
      </section>

      <About />

      <Services />

      <Experience />

      <Contact />
    </main>
  );
};

export default Home;
