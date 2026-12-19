import { Fragment, type ComponentType, type SVGProps } from "react";
import { motion } from "framer-motion";

import {
  ExpoIcon,
  ExpressIcon,
  FirebaseIcon,
  GitIcon,
  GithubIcon,
  MongodbIcon,
  MysqlIcon,
  PostgresqlIcon,
  PrismaIcon,
  ReactIcon,
  ReactNativeIcon,
  SupabaseIcon,
  TailwindIcon,
  TypescriptIcon,
  VercelIcon,
} from "@/components/skillIcons";

type Tool = {
  name: string;
  Icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type Offering = {
  name: string;
  description: string;
  tools: Tool[];
};

const offerings: Offering[] = [
  {
    name: "Web applications",
    description:
      "Dashboards and investor portals, from a responsive React frontend to the Express APIs and SQL or NoSQL databases behind it.",
    tools: [
      { name: "React", Icon: ReactIcon },
      { name: "TypeScript", Icon: TypescriptIcon },
      { name: "Tailwind CSS", Icon: TailwindIcon },
      { name: "Express", Icon: ExpressIcon },
      { name: "Prisma", Icon: PrismaIcon },
      { name: "PostgreSQL", Icon: PostgresqlIcon },
      { name: "MySQL", Icon: MysqlIcon },
      { name: "MongoDB", Icon: MongodbIcon },
      { name: "Supabase", Icon: SupabaseIcon },
      { name: "Firebase", Icon: FirebaseIcon },
      { name: "Vercel", Icon: VercelIcon },
    ],
  },
  {
    name: "Mobile apps",
    description:
      "Cross-platform iOS and Android apps with React Native and Expo, shipped to the App Store and Google Play.",
    tools: [
      { name: "React Native", Icon: ReactNativeIcon },
      { name: "Expo", Icon: ExpoIcon },
      { name: "Reanimated" },
      { name: "TypeScript", Icon: TypescriptIcon },
    ],
  },
  {
    name: "Landing pages and business sites",
    description: "Fast sites that explain an offer and work on any screen.",
    tools: [
      { name: "React", Icon: ReactIcon },
      { name: "Tailwind CSS", Icon: TailwindIcon },
      { name: "Vercel", Icon: VercelIcon },
    ],
  },
  {
    name: "Version control",
    description:
      "Clean commit history, focused pull requests and code that is easy to review.",
    tools: [
      { name: "Git", Icon: GitIcon },
      { name: "GitHub", Icon: GithubIcon },
    ],
  },
];

const Services = () => {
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
          {offerings.map((item) => (
            <div
              key={item.name}
              className="grid gap-3 py-8 md:grid-cols-[0.95fr_1.45fr_1fr] md:items-baseline md:gap-8"
            >
              <h3 className="font-display text-2xl font-medium leading-snug text-ink">
                {item.name}
              </h3>
              <p className="max-w-[65ch] text-base leading-relaxed text-ink md:text-lg">
                {item.description}
              </p>
              <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-base leading-relaxed text-slate">
                {item.tools.map(({ name, Icon }, index) => (
                  <Fragment key={name}>
                    {index > 0 && (
                      <li
                        aria-hidden="true"
                        className="text-slate/60"
                      >
                        ·
                      </li>
                    )}
                    <li className="inline-flex items-center gap-1.5">
                      {Icon && <Icon className="h-4 w-4 shrink-0" />}
                      {name}
                    </li>
                  </Fragment>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
