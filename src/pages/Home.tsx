import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";
import ProjectCard from "@/components/ProjectCard";
import { myProjects } from "@/projects";

const featuredProjects = myProjects.filter((project) => project.featured);

const Home = () => {
  return (
    <main>
      <About />

      <Services />

      <section
        id="projects"
        className="bg-surface px-5 py-16 sm:px-8 md:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
            >
              Work I’ve shipped
            </motion.h2>
            <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-slate">
              Investor portals, mobile apps and storefronts built for clients
              and teams.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center text-base font-medium text-ink underline decoration-ink underline-offset-4 transition-colors duration-200 hover:text-slate hover:decoration-slate"
            >
              View all projects
            </Link>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
};

export default Home;
