import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const navigationLinks = [
  { label: "About", href: "/#about", isRoute: false },
  { label: "Services", href: "/#services", isRoute: false },
  { label: "Projects", href: "/projects", isRoute: true },
  { label: "Contact", href: "/#contact", isRoute: false },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      className="bg-navy px-5 py-16 text-cream sm:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <a
              href="/#about"
              className="inline-flex min-h-11 items-center font-display text-2xl font-medium text-cream transition-colors duration-200 hover:text-mist"
            >
              Emmanuel Oyeleke
            </a>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-mist">
              Web and mobile applications built with React, React Native, and
              TypeScript.
            </p>

            <div
              className="mt-6 flex items-center gap-2"
              aria-label="Social links"
            >
              <a
                href="https://github.com/Opesco12"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] text-cream transition-colors duration-200 hover:text-mist"
              >
                <Github
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://x.com/Opesco123"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] text-cream transition-colors duration-200 hover:text-mist"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] fill-current"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.967 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/emmanuel-oyeleke-330469320/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] text-cream transition-colors duration-200 hover:text-mist"
              >
                <Linkedin
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
              <a
                href="mailto:oyelekemmanuel@gmail.com"
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-[8px] text-cream transition-colors duration-200 hover:text-mist"
              >
                <Mail
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div>
            <p className="text-base font-medium text-cream">Links</p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col items-start gap-1"
            >
              {navigationLinks.map((link) =>
                link.isRoute ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="inline-flex min-h-11 items-center text-base text-mist transition-colors duration-200 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-base text-mist transition-colors duration-200 hover:text-cream"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </nav>
          </div>

          <div>
            <p className="text-base font-medium text-cream">Direct email</p>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-mist">
              Have a role, project, or collaboration in mind? Send an email any
              time.
            </p>
            <a
              href="mailto:oyelekemmanuel@gmail.com"
              className="mt-4 inline-flex min-h-11 items-center text-base font-medium text-cream underline decoration-cream underline-offset-4 transition-colors duration-200 hover:text-mist hover:decoration-mist"
            >
              oyelekemmanuel@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Emmanuel Oyeleke. All rights reserved.</p>
          <p>Built by me.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
