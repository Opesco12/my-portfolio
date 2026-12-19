import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const sectionIds = ["about", "services", "projects", "contact"];

const navLinks = [
  { name: "About", id: "about", href: "/#about" },
  { name: "Services", id: "services", href: "/#services" },
  { name: "Projects", id: "projects", href: "/#projects" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);

      if (location.pathname !== "/") {
        navigate(`/#${sectionId}`);
        return;
      }

      const element = document.getElementById(sectionId);
      if (!element) return;

      const navbarOffset = 84;
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - navbarOffset, behavior: "smooth" });
    },
    [location.pathname, navigate],
  );

  useEffect(() => {
    const updateNavbar = () => setIsScrolled(window.scrollY > 12);

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    let animationFrame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const probePosition =
          window.scrollY + Math.min(window.innerHeight * 0.35, 320);
        let currentSection = "";

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);
          if (!section) return;

          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;
          if (sectionTop <= probePosition) currentSection = id;
        });

        const isAtPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;

        setActiveSection(isAtPageBottom ? "contact" : currentSection);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const hash = location.hash.replace("#", "");
    if (!sectionIds.includes(hash)) return;

    const animationFrame = requestAnimationFrame(() => scrollToSection(hash));
    return () => cancelAnimationFrame(animationFrame);
  }, [location.hash, location.key, location.pathname, scrollToSection]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const navElement = navRef.current;
    const pageContent = document.getElementById("page-content");

    if (isMenuOpen) {
      wasMenuOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;

      navElement?.setAttribute("inert", "");
      pageContent?.setAttribute("inert", "");

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setIsMenuOpen(false);
          return;
        }

        if (event.key !== "Tab" || !menuRef.current) return;

        const focusable = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => closeButtonRef.current?.focus());

      return () => {
        navElement?.removeAttribute("inert");
        pageContent?.removeAttribute("inert");
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false;
      openButtonRef.current?.focus();
    }
  }, [isMenuOpen]);

  const activeLink = location.pathname.startsWith("/projects")
    ? "projects"
    : location.pathname === "/"
      ? activeSection
      : "";

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname !== "/") return;

    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={`sticky top-0 z-50 border-b bg-cream px-5 py-3 transition-colors duration-200 sm:px-8 ${
          isScrolled ? "border-line" : "border-transparent"
        }`}
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4">
          <Link
            to="/"
            onClick={handleHomeClick}
            aria-label="Go to the top of the homepage"
            className="inline-flex min-h-11 items-center rounded-[8px] px-2 font-mono text-lg font-bold tracking-[-0.06em] text-ink transition-opacity duration-200 hover:opacity-70"
          >
            {"</>"}
          </Link>

          <ul className="mx-auto hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = activeLink === link.id;

              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`inline-flex min-h-11 items-center text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-ink underline decoration-ink decoration-2 underline-offset-4"
                        : "text-slate hover:text-ink"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center justify-end md:flex">
            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-night px-5 py-2.5 text-sm font-medium text-cream transition-colors duration-200 hover:bg-navy active:bg-ink"
            >
              Get in touch
            </a>
          </div>

          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-menu"
            className="flex h-11 w-11 items-center justify-center justify-self-end rounded-[8px] border border-slate text-ink transition-colors duration-200 hover:bg-surface active:bg-line md:hidden"
          >
            <Menu
              size={22}
              aria-hidden="true"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            data-surface="dark"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="fixed inset-0 z-[100] bg-night px-5 py-3 text-cream sm:px-8 md:hidden"
          >
            <div className="mx-auto flex h-full max-w-6xl flex-col">
              <div className="flex items-center justify-between">
                <span className="inline-flex min-h-11 items-center px-2 font-mono text-lg font-bold tracking-[-0.06em] text-cream">
                  {"</>"}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-mist text-cream transition-colors duration-200 hover:bg-navy active:bg-navy"
                >
                  <X
                    size={22}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center">
                <ul className="space-y-4">
                  {navLinks.map((link) => {
                    const isActive = activeLink === link.id;

                    return (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          aria-current={isActive ? "location" : undefined}
                          onClick={(event) => {
                            event.preventDefault();
                            setIsMenuOpen(false);
                            scrollToSection(link.id);
                          }}
                          className={`inline-flex min-h-11 items-center py-2 font-display text-4xl font-medium leading-tight text-cream transition-colors duration-200 hover:text-mist ${
                            isActive
                              ? "underline decoration-cream decoration-2 underline-offset-4"
                              : ""
                          }`}
                        >
                          {link.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href="/#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    setIsMenuOpen(false);
                    scrollToSection("contact");
                  }}
                  className="mt-10 inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-cream px-6 py-3 text-base font-medium text-night transition-colors duration-200 hover:bg-surface active:bg-line"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
