"use client";

import { motion } from "framer-motion";
import {
  Bot,
  GraduationCap,
  Languages as LanguagesIcon,
  Layers,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  LANGUAGES,
  PROFILE,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "@/data/portfolio";

function CategoryIcon({ icon }: { icon: SkillCategory["icon"] }) {
  const className = "h-4 w-4 shrink-0 text-[#A3A3A3]";
  switch (icon) {
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
  }
}

export function StackMatrix() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-16 border-b border-[#262626] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[#262626] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="tabular-nums-editorial text-[14px] uppercase tracking-[0.2em] text-[#A3A3A3] sm:text-[15px]">
              04 / Technical Stack &amp; Credentials
            </p>
            <h2 className="mt-3 text-3xl font-normal tracking-tight text-[#FFFFFF] sm:text-5xl">
              Engineering Capabilities
            </h2>
          </div>

          <p className="max-w-sm text-sm italic leading-relaxed text-[#A3A3A3]">
            Core disciplines spanning physical hardware CAD, multi-site robot
            operations, 3D simulation, and rapid operator tooling.
          </p>
        </motion.div>

        {/* Balanced 2x2 Open Editorial Capabilities Grid */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col border-t border-[#262626] pt-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="tabular-nums-editorial text-[13px] uppercase tracking-[0.16em] text-[#A3A3A3] sm:text-[14px]">
                  {category.code} / {category.eyebrow}
                </span>
                <CategoryIcon icon={category.icon} />
              </div>

              <h3 className="mt-3.5 text-xl font-normal leading-snug text-[#FFFFFF] sm:text-2xl">
                {category.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                {category.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-y-2 border-t border-[#262626]/80 pt-4">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D4]"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFFFFF]/70"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Open Education & Languages Editorial Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-1 gap-12 border-t border-[#262626] pt-12 md:grid-cols-12"
        >
          {/* RMIT Education (7 cols) */}
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 text-[14px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Education</span>
              </p>
              <span className="tabular-nums-editorial text-[14px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                {PROFILE.education.period}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-normal leading-snug text-[#FFFFFF] sm:text-3xl">
              {PROFILE.education.degree}
            </h3>

            <p className="mt-2 text-sm text-[#D4D4D4]">
              {PROFILE.education.institution} ·{" "}
              <span className="text-[#A3A3A3]">
                {PROFILE.education.location}
              </span>
            </p>
          </div>

          {/* Languages (5 cols) */}
          <div className="md:col-span-5">
            <p className="inline-flex items-center gap-2 text-[14px] uppercase tracking-[0.16em] text-[#A3A3A3]">
              <LanguagesIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Languages</span>
            </p>

            <div className="mt-4 divide-y divide-[#262626]">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-lg text-[#FFFFFF]">{lang.name}</span>
                    <span className="tabular-nums-editorial whitespace-nowrap text-[14px] uppercase tracking-[0.14em] text-[#FFFFFF]">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#A3A3A3]">
                    {lang.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
