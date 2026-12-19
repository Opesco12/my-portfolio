import { Link } from "react-router-dom";

import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

const isMobileApp = (project: Project) =>
  Boolean(project.mobileApp) ||
  project.technologies.some((technology) => {
    const normalized = technology.toLowerCase();
    return normalized === "react native" || normalized === "react-native";
  });

const getCardGroundClass = (index: number, theme?: "night" | "navy") => {
  if (theme === "night") return "bg-night";
  if (theme === "navy") return "bg-navy";

  const mobileGround = index % 2 === 0 ? "bg-night" : "bg-navy";
  const row = Math.floor(index / 2);
  const col = index % 2;
  const desktopGround = (row + col) % 2 === 0 ? "md:bg-night" : "md:bg-navy";

  return `${mobileGround} ${desktopGround}`;
};

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const groundClass = getCardGroundClass(index, project.theme);
  const previewSrc = project.cardImage ?? project.images[0];
  const showStoreIcons = isMobileApp(project);

  return (
    <Link
      to={`/projects/${project.slug}`}
      data-surface="dark"
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night lg:min-h-[420px] ${groundClass}`}
    >
      <div className="relative z-10 flex flex-1 flex-col justify-between p-8 sm:p-10 lg:w-[54%] lg:p-10 lg:pr-4">
        {showStoreIcons ? (
          <div
            className="mb-8 flex items-center gap-3 text-mist"
            aria-label="Mobile app for Google Play and Apple App Store"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
              aria-hidden="true"
            >
              <path d="M3.5 3.4C3.5 2.9 3.7 2.5 4 2.2L13.1 12 4 21.8c-.3-.3-.5-.7-.5-1.2V3.4ZM5 2c.4-.2.9-.2 1.4.1l10.1 5.8-2.5 3.3L5 2Zm9 10.8 2.5 3.3-10.1 5.8c-.5.3-1 .3-1.4.1l9-9.2Zm3.4-4.3 3.1 1.8c1 .6 1 2.8 0 3.4l-3.1 1.8L14.9 12l2.5-3.5Z" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M10.8 4.5 18.5 18.2" />
              <path d="M13.2 4.5 7.4 14.8" />
              <path d="M6.1 17.1 5.5 18.2" />
              <path d="M4.5 15.2h9.6" />
              <path d="M16.9 15.2h2.6" />
            </svg>
          </div>
        ) : (
          <div aria-hidden="true" />
        )}

        <div>
          {project.status && (
            <p className="mb-3 text-sm font-medium text-mist">
              {project.status}
            </p>
          )}

          <h3 className="font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.02em] text-cream sm:text-[2.25rem] xl:text-[2.5rem]">
            {project.title}
          </h3>

          <p className="mt-4 max-w-[32ch] text-base leading-relaxed text-mist">
            {project.subtitle}
          </p>

          <span className="mt-8 inline-flex min-h-11 w-fit items-center rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-night transition-colors duration-200 group-hover:bg-surface group-active:bg-line">
            View project →
          </span>
        </div>
      </div>

      <div className="relative mt-2 w-[88%] self-end pr-0 transition-transform duration-250 ease-out group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0 lg:pointer-events-none lg:absolute lg:-right-[10%] lg:-bottom-4 lg:mt-0 lg:w-[55%]">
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
          <div className="overflow-hidden rounded-tl-[16px] bg-surface lg:rounded-[16px]">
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
    </Link>
  );
};

export default ProjectCard;
