import { motion } from "framer-motion";

const offerings = [
  {
    name: "Web applications",
    description:
      "Dashboards and investor portals in React and TypeScript, responsive and accessible.",
    tools: "React, TypeScript, Tailwind CSS, Firebase, Vercel",
  },
  {
    name: "Mobile apps",
    description:
      "Cross-platform iOS and Android apps with React Native and Expo, shipped to the App Store and Google Play.",
    tools: "React Native, Expo, Reanimated, TypeScript",
  },
  {
    name: "Landing pages and business sites",
    description:
      "Fast sites that explain an offer and work on any screen.",
    tools: "React, Tailwind CSS, Vercel",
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
              <p className="text-base leading-relaxed text-slate">
                {item.tools}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[65ch] text-base leading-relaxed text-slate">
          Day to day I also use Git, GitHub, Figma, Postman and VS Code.
        </p>
      </div>
    </section>
  );
};

export default Services;
