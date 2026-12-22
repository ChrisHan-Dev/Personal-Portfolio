"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SECTION_INDEX } from "@/data/portfolio";

export function SectionIndexRail() {
  const [activeId, setActiveId] = useState<string>(SECTION_INDEX[0].id);

  useEffect(() => {
    const sectionElements = SECTION_INDEX.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Ensure final section activates cleanly when scrolled to bottom
      if (docHeight - scrollBottom <= 48) {
        setActiveId(SECTION_INDEX[SECTION_INDEX.length - 1].id);
        return;
      }

      const viewportAnchor = window.innerHeight * 0.34;
      let currentId = SECTION_INDEX[0].id;

      for (const el of sectionElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor) {
          currentId = el.id;
        }
      }

      setActiveId(currentId);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActiveFromScroll();
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, []);

  const handleJump = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Page section index"
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 lg:flex xl:left-6"
    >
      <nav className="relative flex flex-col border-l border-[#262626] pl-3.5 xl:pl-4">
        <p className="mb-3 hidden text-[13px] uppercase tracking-[0.18em] text-[#737373] xl:block">
          Index
        </p>

        <ul className="space-y-3">
          {SECTION_INDEX.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id} className="relative">
                {isActive ? (
                  <motion.span
                    layoutId="section-index-rail-active"
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 32,
                    }}
                    className="absolute -left-[15px] top-0.5 bottom-0.5 w-[2px] bg-[#FFFFFF] xl:-left-[17px]"
                    aria-hidden="true"
                  />
                ) : null}

                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleJump(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex items-baseline gap-2 whitespace-nowrap text-[13px] uppercase tracking-[0.11em] transition-colors xl:text-[14px] ${
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#737373] hover:text-[#D4D4D4]"
                  }`}
                >
                  <span
                    className={`tabular-nums-editorial transition-opacity ${
                      isActive
                        ? "opacity-100"
                        : "opacity-60 group-hover:opacity-90"
                    }`}
                  >
                    {item.code}
                  </span>
                  <span className="hidden xl:inline">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
