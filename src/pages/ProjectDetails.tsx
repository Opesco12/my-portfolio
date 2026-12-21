import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import QRCode from "react-qr-code";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import NotFound from "@/pages/NotFound";
import { pillDark } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { myProjects } from "@/projects";
import { usePageMeta } from "@/lib/usePageMeta";
import { notFoundMeta, projectMeta } from "@/seo";

const technologyLabels: Record<string, string> = {
  typescript: "TypeScript",
  react: "React",
  "react native": "React Native",
  "react-native": "React Native",
  expo: "Expo",
  tailwind: "Tailwind CSS",
  firebase: "Firebase",
  postman: "Postman",
  "google-maps": "Google Maps",
  reanimated: "Reanimated",
  node: "Node.js",
  express: "Express",
  onesignal: "OneSignal",
};

const formatTechnology = (technology: string) =>
  technologyLabels[technology.toLowerCase()] ?? technology;

const formatTechnologiesSentence = (technologies: string[]) => {
  const formatted = technologies.map(formatTechnology);
  if (formatted.length === 0) return "";
  if (formatted.length === 1) return `Built with ${formatted[0]}.`;
  if (formatted.length === 2) {
    return `Built with ${formatted[0]} and ${formatted[1]}.`;
  }
  return `Built with ${formatted.slice(0, -1).join(", ")} and ${formatted[formatted.length - 1]}.`;
};

const getProjectCategory = (technologies: string[], isMobile?: boolean) => {
  const normalizedTechnologies = technologies.map((technology) =>
    technology.toLowerCase(),
  );
  const hasWeb = normalizedTechnologies.includes("react");
  const hasMobile =
    isMobile ||
    normalizedTechnologies.includes("react native") ||
    normalizedTechnologies.includes("react-native");

  if (hasWeb && hasMobile) return "Web and mobile application";
  if (hasMobile) return "Mobile application";
  return "Web application";
};

const ProjectDetails = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [currentImage, setCurrentImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const params = useParams();

  const project = useMemo(
    () => myProjects.find((projectItem) => projectItem.slug === params.project),
    [params.project],
  );

  const pageMeta = useMemo(
    () => (project ? projectMeta(project) : notFoundMeta),
    [project],
  );
  usePageMeta(pageMeta);

  // Projects with a cover mockup show a 4:3 gallery. Their own mockups
  // (kept under /projects/) fill each slide; web screenshots sit padded
  // inside it.
  const hasMockups = Boolean(project?.cardCover);
  const isMockup = (image: string) =>
    hasMockups && image.startsWith("/projects/");

  const projectIndex = project ? myProjects.indexOf(project) : -1;
  const nextProject =
    projectIndex >= 0
      ? myProjects[(projectIndex + 1) % myProjects.length]
      : undefined;

  useEffect(() => {
    setCurrentImage(0);
    setIsLightboxOpen(false);
  }, [params.project]);

  useEffect(() => {
    if (!api) return;

    const updateCurrentImage = () => setCurrentImage(api.selectedScrollSnap());
    updateCurrentImage();
    api.on("select", updateCurrentImage);
    api.on("reInit", updateCurrentImage);

    return () => {
      api.off("select", updateCurrentImage);
      api.off("reInit", updateCurrentImage);
    };
  }, [api]);

  if (!project) {
    return <NotFound />;
  }

  const caseStudy = project.caseStudy;
  const category =
    caseStudy?.category ??
    getProjectCategory(project.technologies, project.mobileApp);

  return (
    <main className="w-full bg-white px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          to="/projects"
          className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-slate transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" />
          Back to all projects
        </Link>

        <header className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h1 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.025em] text-ink">
              {project.title}
            </h1>
            <p className="mt-4 text-base text-slate">{category}</p>
            <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-ink">
              {project.subtitle}
            </p>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className={cn(pillDark, "w-fit gap-2 px-6 py-3 text-sm")}
            >
              View live project
              <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
        </header>

        <section
          aria-label="Project gallery"
          data-surface="dark"
          className={cn(
            "mt-12 overflow-hidden rounded-lg bg-navy md:mt-16",
            // Mockups bring their own background, so they fill the gallery.
            hasMockups ? "p-0" : "p-4 sm:p-6 md:p-8",
          )}
        >
          <Carousel
            setApi={setApi}
            opts={{ loop: project.images.length > 1 }}
            className="w-full"
          >
            <CarouselContent>
              {project.images.map((image, index) => (
                <CarouselItem key={`${image}-${index}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentImage(index);
                      setIsLightboxOpen(true);
                    }}
                    aria-label={`Open ${project.title} screenshot ${index + 1}`}
                    className={cn(
                      "block w-full cursor-zoom-in overflow-hidden",
                      hasMockups ? "aspect-[4/3]" : "rounded-md bg-surface",
                      hasMockups &&
                        !isMockup(image) &&
                        "flex items-center p-4 sm:p-6 md:p-8",
                    )}
                  >
                    <img
                      src={image}
                      alt={`${project.title} interface screenshot ${index + 1}`}
                      width={1600}
                      height={isMockup(image) ? 1200 : 900}
                      className={cn(
                        "w-full",
                        isMockup(image)
                          ? "h-full object-cover"
                          : "aspect-[16/9] object-contain",
                        hasMockups &&
                          !isMockup(image) &&
                          "rounded-md bg-surface",
                      )}
                    />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>

            {project.images.length > 1 && (
              <>
                <CarouselPrevious className="left-3 size-11 border-0 bg-white text-night hover:bg-line active:bg-line md:left-5" />
                <CarouselNext className="right-3 size-11 border-0 bg-white text-night hover:bg-line active:bg-line md:right-5" />
              </>
            )}

            {project.images.length > 1 && (
              <div className="mt-4 flex justify-center gap-1">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Show screenshot ${index + 1}`}
                    aria-current={currentImage === index ? "true" : undefined}
                    onClick={() => api?.scrollTo(index)}
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                        currentImage === index
                          ? "w-6 bg-white"
                          : "w-2 bg-mist hover:bg-white"
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </Carousel>
        </section>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="space-y-14">
            <section>
              <h2 className="font-display text-3xl font-medium leading-tight text-ink">
                Overview
              </h2>
              <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink md:text-xl">
                {caseStudy?.overview ?? project.description}
              </p>
            </section>

            {caseStudy && (
              <>
                <section>
                  <h2 className="font-display text-3xl font-medium leading-tight text-ink">
                    Key features
                  </h2>
                  <ul className="mt-6 divide-y divide-line border-y border-line">
                    {caseStudy.features.map((feature) => (
                      <li
                        key={feature}
                        className="py-4 text-lg leading-relaxed text-ink"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>

                <section
                  data-surface="dark"
                  className="rounded-lg bg-night p-8 text-white md:p-10"
                >
                  <h2 className="font-display text-2xl font-medium text-mist">
                    Outcome
                  </h2>
                  <p className="mt-4 max-w-[65ch] font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                    {caseStudy.outcome}
                  </p>
                </section>
              </>
            )}
          </div>

          <aside className="h-fit rounded-lg bg-surface p-6 md:p-8 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-medium text-ink">
              Project details
            </h2>

            <dl className="mt-6 space-y-6">
              {caseStudy?.role && (
                <div>
                  <dt className="text-sm font-medium text-slate">
                    Project scope
                  </dt>
                  <dd className="mt-1 text-base leading-relaxed text-ink">
                    {caseStudy.role}
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-sm font-medium text-slate">Technologies</dt>
                <dd className="mt-1 text-base leading-relaxed text-ink">
                  {formatTechnologiesSentence(project.technologies)}
                </dd>
              </div>
            </dl>

            {project.mobileApp && project.expoUrl && (
              <div className="mt-8 border-t border-line pt-8">
                <div className="rounded-md bg-surface p-2">
                  <QRCode
                    size={256}
                    style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                    value={project.expoUrl}
                    viewBox="0 0 256 256"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-slate">
                  Scan to open in Expo Go
                </p>
              </div>
            )}

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className={cn(pillDark, "mt-8 w-full gap-2 px-5 py-3 text-sm")}
              >
                View live project
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </aside>
        </div>

        {nextProject && (
          <section className="mt-20 md:mt-28">
            <h2 className="font-display text-2xl font-medium text-slate">
              Next project
            </h2>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group mt-4 flex items-center justify-between gap-6 py-2"
            >
              <span className="max-w-4xl font-display text-3xl font-medium leading-tight text-ink transition-colors duration-200 group-hover:text-slate sm:text-5xl">
                {nextProject.title}
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-night text-white transition-colors duration-200 group-hover:bg-navy md:h-14 md:w-14">
                <ArrowUpRight size={22} aria-hidden="true" />
              </span>
            </Link>
          </section>
        )}
      </div>

      <Lightbox
        index={currentImage}
        open={isLightboxOpen}
        close={() => setIsLightboxOpen(false)}
        slides={project.images.map((image) => ({ src: image }))}
      />
    </main>
  );
};

export default ProjectDetails;
