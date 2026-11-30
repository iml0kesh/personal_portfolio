import { useState, useEffect, useRef } from "react";
import { motion as Motion, AnimatePresence, MotionConfig } from "framer-motion";
import { PROFILE } from "./data/portfolioData";
import { WorkTab } from "./components/WorkTab";
import { PersonalTab } from "./components/PersonalTab";
import { TechDoodleBg } from "./components/TechDoodleBg";

const TABS = [
  { id: "work", label: "Work & Security" },
  { id: "personal", label: "OOO", badge: "Out of Office" },
];

const EASE = [0.22, 1, 0.36, 1];

function SunIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });
  const [activeTab, setActiveTab] = useState("work");
  const transitionTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-mode",
      activeTab === "personal" ? "ooo" : "work"
    );
  }, [activeTab]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;

    root.classList.add("theme-transitioning");
    void root.offsetHeight;
    setTheme(nextTheme);

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 560);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <TechDoodleBg mode={activeTab} />

        {/* Sticky Minimal Navbar */}
        <header className="navbar">
          <div className="nav-inner">
            <a href="#" className="brand">
              {PROFILE.handle}
            </a>

            <div className="nav-actions">
              {activeTab === "work" ? (
                <>
                  <a href="#projects" className="nav-link">
                    Projects
                  </a>
                  <a href="#certifications" className="nav-link">
                    Credentials
                  </a>
                </>
              ) : (
                <span className="nav-mode-tag">Out of Office</span>
              )}
              <Motion.button
                onClick={toggleTheme}
                className="theme-toggle"
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle dark and light theme"
                title={
                  theme === "light"
                    ? "Switch to Dark Mode"
                    : "Switch to Light Mode"
                }
              >
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.span
                    key={theme}
                    className="theme-icon-wrap"
                    initial={{ opacity: 0, rotate: -40, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 40, scale: 0.75 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    {theme === "light" ? <MoonIcon /> : <SunIcon />}
                  </Motion.span>
                </AnimatePresence>
              </Motion.button>
            </div>
          </div>
        </header>

        <main className="container main-content">
          {/* Editorial Hero */}
          <Motion.section
            className="hero"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <div className="hero-top">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="avatar"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div>
                <h1 className="hero-title">{PROFILE.name}</h1>
                <p className="hero-subtitle">{PROFILE.tagline}</p>
              </div>
            </div>

            <p className="hero-bio">{PROFILE.bio}</p>

            <div className="social-row">
              {PROFILE.socials.map((s) => (
                <Motion.a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  whileHover={{ y: -1.5 }}
                  transition={{ duration: 0.15 }}
                >
                  {s.label} ↗
                </Motion.a>
              ))}
              {PROFILE.email && (
                <Motion.a
                  href={`mailto:${PROFILE.email}`}
                  className="social-pill"
                  whileHover={{ y: -1.5 }}
                  transition={{ duration: 0.15 }}
                >
                  Email ↗
                </Motion.a>
              )}
              {PROFILE.resumeUrl && (
                <Motion.a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill social-pill-accent"
                  whileHover={{ y: -1.5 }}
                  transition={{ duration: 0.15 }}
                >
                  Resume ↗
                </Motion.a>
              )}
            </div>
          </Motion.section>

          {/* Clean Editorial Tab Switcher */}
          <nav className="tab-bar" aria-label="Portfolio sections">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`tab-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="tab-badge">{tab.badge}</span>
                  )}
                  {isActive && (
                    <Motion.span
                      layoutId="active-tab-underline"
                      className="tab-underline"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 38,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <AnimatePresence mode="wait">
            <Motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {activeTab === "work" ? <WorkTab /> : <PersonalTab />}
            </Motion.div>
          </AnimatePresence>
        </main>

        <footer className="footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            {PROFILE.email && (
              <a href={`mailto:${PROFILE.email}`} className="inline-link">
                {PROFILE.email}
              </a>
            )}
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
