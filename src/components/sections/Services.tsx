import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ServiceId = "web" | "mobile" | "landing";

type Offering = {
  id: ServiceId;
  name: string;
  description: string;
  tools: string;
};

const offerings: Offering[] = [
  {
    id: "web",
    name: "Web applications",
    description:
      "Dashboards and investor portals in React and TypeScript, responsive and accessible.",
    tools: "React, TypeScript, Tailwind CSS, Firebase, Vercel",
  },
  {
    id: "mobile",
    name: "Mobile apps",
    description:
      "Cross-platform iOS and Android apps with React Native and Expo, shipped to the App Store and Google Play.",
    tools: "React Native, Expo, Reanimated, TypeScript",
  },
  {
    id: "landing",
    name: "Landing pages and business sites",
    description: "Fast sites that explain an offer and work on any screen.",
    tools: "React, Tailwind CSS, Vercel",
  },
];

const iconTransition = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1] as const,
};

type ServiceIconProps = {
  id: ServiceId;
  active: boolean;
};

const ServiceIcon = ({ id, active }: ServiceIconProps) => {
  const prefersReducedMotion = useReducedMotion();
  const animateActive = active && !prefersReducedMotion;

  if (id === "web") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="2"
        />
        <line
          x1="3"
          y1="9"
          x2="21"
          y2="9"
        />
        <motion.line
          x1="8"
          y1="9"
          x2="8"
          y2="20"
          animate={{ x: animateActive ? 1.5 : 0 }}
          transition={iconTransition}
        />
        <motion.path
          d="M12 13h5M12 16.5h3.5"
          animate={{ x: animateActive ? 1.5 : 0, opacity: animateActive ? 1 : 0.85 }}
          transition={iconTransition}
        />
      </svg>
    );
  }

  if (id === "mobile") {
    return (
      <motion.svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5"
        animate={{
          y: animateActive ? -2 : 0,
          rotate: animateActive ? -4 : 0,
        }}
        transition={iconTransition}
      >
        <rect
          x="6"
          y="2.5"
          width="12"
          height="19"
          rx="2.5"
        />
        <motion.rect
          x="9"
          y="6.5"
          width="6"
          height="6"
          rx="1"
          animate={{ y: animateActive ? -1.5 : 0 }}
          transition={iconTransition}
        />
        <motion.line
          x1="10"
          y1="17.5"
          x2="14"
          y2="17.5"
          animate={{ y: animateActive ? -1 : 0 }}
          transition={iconTransition}
        />
      </motion.svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <rect
        x="3"
        y="3.5"
        width="18"
        height="17"
        rx="2"
      />
      <motion.rect
        x="6"
        y="6.5"
        width="12"
        height="4.5"
        rx="1"
        animate={{ y: animateActive ? -1 : 0 }}
        transition={iconTransition}
      />
      <motion.rect
        x="6"
        y="13.5"
        width="5"
        height="4"
        rx="1"
        animate={{ x: animateActive ? -1 : 0, y: animateActive ? 0.5 : 0 }}
        transition={iconTransition}
      />
      <motion.rect
        x="13"
        y="13.5"
        width="5"
        height="4"
        rx="1"
        animate={{ x: animateActive ? 1 : 0, y: animateActive ? 0.5 : 0 }}
        transition={iconTransition}
      />
    </svg>
  );
};

const Services = () => {
  const [activeId, setActiveId] = useState<ServiceId | null>(null);

  return (
    <section
      id="services"
      className="bg-cream px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl md:text-5xl"
        >
          What I build, and what I build it with.
        </motion.h2>

        <div className="mt-12 divide-y divide-line border-y border-line md:mt-16">
          {offerings.map((item) => {
            const isActive = activeId === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onMouseLeave={() =>
                  setActiveId((current) =>
                    current === item.id ? null : current,
                  )
                }
                onClick={() =>
                  setActiveId((current) =>
                    current === item.id ? null : item.id,
                  )
                }
                className="grid gap-4 py-8 md:grid-cols-[1.05fr_1.4fr_1fr] md:items-start md:gap-8"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] transition-colors duration-200 ${
                      isActive
                        ? "bg-night text-cream"
                        : "bg-surface text-night"
                    }`}
                  >
                    <ServiceIcon
                      id={item.id}
                      active={isActive}
                    />
                  </span>
                  <h3 className="pt-1 font-display text-2xl font-medium leading-snug text-ink">
                    {item.name}
                  </h3>
                </div>

                <p className="max-w-[65ch] pt-1 text-base leading-relaxed text-ink md:text-lg">
                  {item.description}
                </p>

                <p
                  className={`pt-1 text-base leading-relaxed transition-colors duration-200 ${
                    isActive ? "text-ink" : "text-slate"
                  }`}
                >
                  {item.tools}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
