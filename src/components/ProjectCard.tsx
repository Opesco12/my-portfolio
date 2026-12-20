import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { pillLight } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";
import { reveal } from "@/lib/motion";

const MotionLink = motion.create(Link);

type ProjectCardProps = {
  project: Project;
  index: number;
  isFullWidth?: boolean;
};

const formatStores = (stores?: Project["stores"]) => {
  if (!stores || stores.length === 0) return null;

  const hasAppStore = stores.includes("app-store");
  const hasGooglePlay = stores.includes("google-play");

  if (hasAppStore && hasGooglePlay) return "On the App Store and Google Play";
  if (hasAppStore) return "On the App Store";
  if (hasGooglePlay) return "On Google Play";

  return null;
};

const getCardGroundClass = (index: number, theme?: "night" | "navy") => {
  if (theme === "night") return "bg-night";
  if (theme === "navy") return "bg-navy";

  const mobileGround = index % 2 === 0 ? "bg-night" : "bg-navy";
  const row = Math.floor(index / 2);
  const col = index % 2;
  const desktopGround = (row + col) % 2 === 0 ? "md:bg-night" : "md:bg-navy";

  return `${mobileGround} ${desktopGround}`;
};

const ProjectCard = ({
  project,
  index,
  isFullWidth = false,
}: ProjectCardProps) => {
  const groundClass = getCardGroundClass(index, project.theme);
  const previewSrc = project.cardImage ?? project.images[0];
  const storeLabel = formatStores(project.stores);

  return (
    <MotionLink
      {...reveal(index % 2 === 1 ? 0.08 : 0)}
      to={`/projects/${project.slug}`}
      data-surface="dark"
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night lg:min-h-[420px]",
        isFullWidth && "md:col-span-2 md:min-h-[420px]",
        groundClass,
      )}
    >
      <div
        className={cn(
          "relative z-10 flex flex-1 flex-col p-8 sm:p-10 lg:p-10 lg:pr-4",
          isFullWidth ? "md:w-[46%] md:max-w-[30rem]" : "lg:w-[54%]",
          storeLabel ? "justify-between" : "justify-end",
        )}
      >
        {storeLabel && (
          <p className="mb-8 text-sm font-medium text-mist">{storeLabel}</p>
        )}

        <div>
          {project.status && (
            <p className="mb-3 text-sm font-medium text-mist">
              {project.status}
            </p>
          )}

          <h3 className="font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.02em] text-white sm:text-[2.25rem] xl:text-[2.5rem]">
            {project.title}
          </h3>

          <p className="mt-4 max-w-[32ch] text-base leading-relaxed text-mist">
            {project.subtitle}
          </p>

          <span
            className={cn(
              pillLight,
              "mt-8 w-fit px-5 py-2.5 text-sm group-hover:bg-surface group-active:bg-line",
            )}
          >
            View project →
          </span>
        </div>
      </div>

      <div
        className={cn(
          "relative mt-2 w-[88%] self-end pr-0 transition-transform duration-250 ease-out group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0",
          isFullWidth
            ? "md:pointer-events-none md:absolute md:-right-[4%] md:-bottom-4 md:mt-0 md:w-[52%] md:max-w-[540px]"
            : "lg:pointer-events-none lg:absolute lg:-right-[10%] lg:-bottom-4 lg:mt-0 lg:w-[55%]",
        )}
      >
        {project.cardImage ? (
          <img
            src={previewSrc}
            alt=""
            loading="lazy"
            width={640}
            height={480}
            className="block h-auto w-full object-contain"
          />
        ) : (
          <div
            className={cn(
              "overflow-hidden rounded-tl-md bg-surface",
              isFullWidth ? "md:rounded-md" : "lg:rounded-md",
            )}
          >
            <img
              src={previewSrc}
              alt=""
              loading="lazy"
              width={640}
              height={480}
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </MotionLink>
  );
};

export default ProjectCard;
