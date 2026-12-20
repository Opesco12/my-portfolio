import { motion } from "framer-motion";

import ProjectCard from "@/components/ProjectCard";
import { myProjects } from "@/projects";
import { usePageMeta } from "@/lib/usePageMeta";
import { projectsMeta } from "@/seo";

const Projects = () => {
  usePageMeta(projectsMeta);

  return (
    <main className="bg-white px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink"
        >
          Projects
        </motion.h1>
        <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-slate">
          Products I’ve built across web and mobile, from concept to production.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
          {myProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              isFullWidth={
                myProjects.length % 2 === 1 && index === myProjects.length - 1
              }
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Projects;
