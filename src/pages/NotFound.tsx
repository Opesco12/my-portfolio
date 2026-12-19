import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="bg-cream px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink">
          This page isn’t here.
        </h1>
        <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-slate">
          The link may have moved, or the address might have a typo.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-night px-6 py-3 text-base font-medium text-cream transition-colors duration-200 hover:bg-navy active:bg-ink"
          >
            Back to home
          </Link>
          <Link
            to="/projects"
            className="inline-flex min-h-11 items-center text-base font-medium text-ink underline decoration-ink underline-offset-4 transition-colors duration-200 hover:text-slate hover:decoration-slate"
          >
            See projects
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
