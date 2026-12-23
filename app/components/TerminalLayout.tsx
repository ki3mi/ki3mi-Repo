"use client";

import { Fragment, type ReactNode, useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { Link } from "react-router";
import { LANGUAGES, useI18n } from "~/lib/i18n";
import { useTerminalTabs, TABS, type TabId } from "~/hooks/useTerminalTabs";

interface TerminalLayoutProps {
  home: ReactNode;
  about: ReactNode;
  skills: ReactNode;
  projects: ReactNode;
  contact: ReactNode;
  footer?: ReactNode;
}

// La pestaña entra desde el fondo, girando hacia el lado de la navegación.
const TAB_VARIANTS: Variants = {
  enter: (dir: number) => ({ opacity: 0, z: -160, rotateY: dir * 12 }),
  center: { opacity: 1, z: 0, rotateY: 0 },
  exit: (dir: number) => ({ opacity: 0, z: -90, rotateY: dir * -8 }),
};

const TAB_IMAGES: Record<TabId, string> = {
  home: "/home.png",
  about: "/about.png",
  skills: "/skills.png",
  projects: "/projects.png",
  contact: "/contact.png",
};

function TabIcon({ tabId, isActive }: { tabId: TabId; isActive: boolean }) {
  return (
    <span
      className="inline-block shrink-0"
      style={{
        mask: `url(${TAB_IMAGES[tabId]}) no-repeat center / contain`,
        WebkitMask: `url(${TAB_IMAGES[tabId]}) no-repeat center / contain`,
        backgroundColor: isActive ? "#00ff41" : "#6b7280",
        width: 14,
        height: 14,
      }}
    />
  );
}

function TabButton({
  tab,
  isActive,
  onClick,
}: {
  tab: (typeof TABS)[number];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono
        transition-colors duration-150 border-r border-surface
        ${isActive
          ? "bg-dark-navy text-matrix-green border-t-2 border-t-matrix-green"
          : "bg-dark-bg text-dim-gray hover:text-terminal-gray hover:bg-surface/50"
        }
      `}
    >
      <TabIcon tabId={tab.id} isActive={isActive} />
      <span>{tab.label}</span>
      {isActive && (
        <span className="w-1.5 h-3 bg-matrix-green/80 animate-blink ml-1" />
      )}
    </button>
  );
}

function LanguageSwitch() {
  const { lang, t } = useI18n();
  return (
    <nav aria-label={t.layout.language} className="-my-2 ml-auto flex shrink-0 items-center text-xs text-dim-gray">
      <span aria-hidden>[</span>
      {LANGUAGES.map((option, i) => (
        <Fragment key={option.lang}>
          {i > 0 && <span aria-hidden>|</span>}
          <Link
            to={option.path}
            lang={option.lang}
            hrefLang={option.lang}
            aria-label={option.name}
            aria-current={option.lang === lang ? "true" : undefined}
            className={`px-2 py-2.5 uppercase transition-colors duration-150
              focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-yellow-accent ${
                option.lang === lang ? "font-bold text-matrix-green" : "hover:text-yellow-accent"
              }`}
          >
            {option.lang}
          </Link>
        </Fragment>
      ))}
      <span aria-hidden>]</span>
    </nav>
  );
}

export function TerminalLayout({
  home,
  about,
  skills,
  projects,
  contact,
  footer,
}: TerminalLayoutProps) {
  const { t } = useI18n();
  const { activeTab, setActiveTab } = useTerminalTabs();
  const [time, setTime] = useState("");
  const [history, setHistory] = useState<TabId[]>(["home"]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [nav, setNav] = useState({ tab: activeTab, dir: 1 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === activeTab) return prev;
      return [...prev, activeTab];
    });
  }, [activeTab]);

  const contentMap: Record<TabId, ReactNode> = {
    home,
    about,
    skills,
    projects,
    contact,
  };

  const indexOf = (id: TabId) => TABS.findIndex((t) => t.id === id);
  if (nav.tab !== activeTab) {
    setNav({ tab: activeTab, dir: Math.sign(indexOf(activeTab) - indexOf(nav.tab)) });
  }

  return (
    <div className="h-[100dvh] flex flex-col bg-dark-navy font-mono overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-2 bg-surface/80 border-b border-surface select-none shrink-0">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-accent/80" />
          <div className="w-3 h-3 rounded-full bg-matrix-green/80" />
        </div>
        <span className="text-xs text-dim-gray truncate">
          developer@portfolio:{" "}
          <span className="text-terminal-gray">~</span>
          <span className="text-matrix-green"> — bash</span>
          <span className="text-dim-gray ml-2 hidden sm:inline">80×24</span>
        </span>
        <LanguageSwitch />
      </div>

      <div className="flex shrink-0 bg-dark-bg border-b border-surface relative">
        <div className="hidden md:flex overflow-x-auto scrollbar-none">
          {TABS.map((tab) => (
            <TabButton
              key={tab.id}
              tab={tab}
              isActive={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            />
          ))}
        </div>

        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden flex items-center gap-2 px-4 py-2 text-xs font-mono text-dim-gray hover:text-terminal-gray transition-colors"
          aria-label={t.layout.menu}
        >
          {mobileMenuOpen ? <X size={16} weight="duotone" /> : <List size={16} weight="duotone" />}
          <span>{TABS.find((t) => t.id === activeTab)?.label}</span>
        </button>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full left-0 right-0 z-50 bg-dark-bg border border-surface shadow-lg md:hidden"
            >
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-2 px-4 py-2.5 text-xs font-mono text-left
                    transition-colors duration-150 border-b border-surface/50 last:border-b-0
                    ${activeTab === tab.id
                      ? "bg-dark-navy text-matrix-green border-l-2 border-l-matrix-green"
                      : "text-dim-gray hover:text-terminal-gray hover:bg-surface/30"
                    }
                  `}
                >
                  <TabIcon tabId={tab.id} isActive={activeTab === tab.id} />
                  <span className="flex-1">{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="w-1.5 h-3 bg-matrix-green/80 animate-blink" />
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto overflow-x-hidden" style={{ zoom: 1.25 }}>
        <div className="min-h-full p-4 sm:p-6 md:p-8">
          <div className="flex items-center gap-2 text-xs text-dim-gray mb-4 shrink-0">
            <span className="text-matrix-green">$</span>
            <span className="text-yellow-accent">cd</span>
            <span>{TABS.find((t) => t.id === activeTab)?.label}</span>
          </div>

          <MotionConfig reducedMotion="user">
            <AnimatePresence
              mode="wait"
              custom={nav.dir}
              onExitComplete={() => scrollRef.current?.scrollTo({ top: 0, behavior: "instant" })}
            >
              <motion.div
                key={activeTab}
                custom={nav.dir}
                variants={TAB_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transformTemplate={(_, generated) =>
                  !generated || generated === "none" ? "none" : `perspective(1200px) ${generated}`
                }
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                {contentMap[activeTab]}
              </motion.div>
            </AnimatePresence>
          </MotionConfig>

          {activeTab === "contact" && footer}
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-1.5 bg-surface/60 border-t border-surface text-[10px] text-dim-gray shrink-0 select-none">
        <div className="flex items-center gap-3">
          <span className="text-matrix-green font-bold">NORMAL</span>
          <span className="hidden sm:inline">
            developer@portfolio:
            <span className="text-yellow-accent">
              ~/{activeTab}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">
            {history.length > 1 ? `#${history.length - 1}` : "#0"}
          </span>
          <span>{time}</span>
          <span className="w-2 h-4 bg-matrix-green/80 animate-blink" />
        </div>
      </div>
    </div>
  );
}
