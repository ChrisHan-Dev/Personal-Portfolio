"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

type CopiedField = "email" | "phone" | null;

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<CopiedField>(null);

  const handleCopy = async (
    value: string,
    field: Exclude<CopiedField, null>
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      window.location.href =
        field === "email" ? `mailto:${value}` : `tel:${value}`;
    }
  };

  return (
    <footer id="contact" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Open Editorial Statement */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="tabular-nums-editorial text-[14px] uppercase tracking-[0.2em] text-[#A3A3A3] sm:text-[15px]">
                05 / Contact
              </p>
              <h2 className="mt-3 text-3xl font-normal leading-tight text-[#FFFFFF] sm:text-4xl">
                Let&apos;s build practical automation, Digital Twins, and
                operator tools.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A3A3A3]">
                Available for Robotics, 3D / ROS 2 Simulation, Mechanical CAD,
                and Automation Tooling roles.
              </p>
            </div>

            <p className="mt-8 inline-flex items-center gap-1.5 text-[14px] uppercase tracking-[0.12em] text-[#A3A3A3]">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          {/* Right Open Contact Channels (Hairline Horizontal Dividers Only) */}
          <div className="flex flex-col justify-between divide-y divide-[#262626] border-t border-[#262626] pt-6 lg:col-span-6 lg:border-t-0 lg:pt-0">
            {/* Email Row */}
            <div className="flex flex-col justify-between gap-3 py-6 first:pt-0 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[13px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-base text-[#FFFFFF] underline-offset-4 hover:underline sm:text-lg"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1, borderColor: "#FFFFFF" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleCopy(PROFILE.email, "email")}
                className={`inline-flex min-w-[148px] shrink-0 items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-[2px] border px-3.5 py-2 text-[13px] uppercase tracking-[0.12em] transition-colors sm:self-center sm:text-[14px] ${
                  copiedField === "email"
                    ? "border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#171717]"
                    : "border-neutral-700 bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#171717]"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedField === "email" ? (
                    <motion.span
                      key="email-copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="email-copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Phone Row */}
            <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#A3A3A3]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[13px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="tabular-nums-editorial block truncate text-base text-[#FFFFFF] underline-offset-4 hover:underline sm:text-lg"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1, borderColor: "#FFFFFF" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                className={`inline-flex min-w-[148px] shrink-0 items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-[2px] border px-3.5 py-2 text-[13px] uppercase tracking-[0.12em] transition-colors sm:self-center sm:text-[14px] ${
                  copiedField === "phone"
                    ? "border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#171717]"
                    : "border-neutral-700 bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#171717]"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copiedField === "phone" ? (
                    <motion.span
                      key="phone-copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="phone-copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Phone</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* External Profiles & CV Action Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-6">
              <motion.a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, borderColor: "#FFFFFF" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border border-neutral-700 bg-transparent px-3.5 py-2 text-[13px] uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#171717] sm:text-[14px]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, borderColor: "#FFFFFF" }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border border-neutral-700 bg-transparent px-3.5 py-2 text-[13px] uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#171717] sm:text-[14px]"
              >
                <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border border-[#FFFFFF] bg-[#FFFFFF] px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#171717] transition-colors hover:bg-[#E5E5E5] sm:text-[14px]"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Download CV</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer Rule */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#262626] pt-6 text-[14px] text-[#A3A3A3] sm:flex-row sm:items-center">
          <p className="tabular-nums-editorial">
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.alias}).
            Proof-of-Work Engineering Portfolio.
          </p>
          <a
            href="#intro"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
