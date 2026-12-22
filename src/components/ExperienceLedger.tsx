"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Calendar, MapPin, X } from "lucide-react";
import {
  EXPERIENCE_LEDGER,
  SYMBOTIC_PROGRESSION,
  type ExperienceItem,
} from "@/data/portfolio";

/**
 * Chronological ordering along the winding S-curve:
 * 2023 Autotech Intern -> 2024 RMIT Drone -> 2024 HPT Vietnam -> 2025 Autotech Machinery -> 2026–Present Symbotic
 */
const CHRONOLOGICAL_EXPERIENCE: ExperienceItem[] = [
  ...EXPERIENCE_LEDGER,
].reverse();

interface StructuredHighlight {
  lead: string;
  body: string;
}

const STRUCTURED_HIGHLIGHTS: Record<string, StructuredHighlight[]> = {
  "exp-symbotic": [
    {
      lead: "4-Level SOP Certification",
      body: "Certified across Buffer (alignment), CHRF (robot sensors & actuators), CC (15-site fleet coordination), and CAS (real-time Collision Avoidance with on-site teams).",
    },
    {
      lead: "90%-Accurate ROS 2 & Gazebo Replica",
      body: "Self-taught ROS 2 and Gazebo to simulate warehouse operations and record SOP-compliant onboarding walkthroughs that reduce incident handling time.",
    },
  ],
  "exp-autotech-me": [
    {
      lead: "Full SolidWorks 3D Assemblies",
      body: "Modeled large automated frames, jigs, fixtures, and inspection machines, optimizing mechanical layouts and automation workflows.",
    },
    {
      lead: "Vendor CAD Adaptation (SMC & MISUMI)",
      body: "Evaluated and modified hydraulic motors, linear actuators, and precision metal blocks to guarantee clash-free fit compatibility.",
    },
    {
      lead: "Machine Base Credit & DFM Packages",
      body: "Integrated HMI panels, E-Boxes, servos, pneumatics, and safety gates—delivering complete DFM drawings, BOMs, and final assembly docs with formal credit for the machine base.",
    },
  ],
  "exp-hpt": [
    {
      lead: "Live Multi-User 3D Metaverse",
      body: "Authored and optimized interactive Blender 3D virtual spaces deployed on a live multi-user server with light ReactJS integration.",
    },
    {
      lead: "Hand-Coded Chat & Admin Dashboard",
      body: "Built a live chat interface and administrative portal from scratch using HTML, CSS, basic TypeScript, and Java without AI coding assistance.",
    },
  ],
  "exp-rmit-drone": [
    {
      lead: "SolidWorks 3D-Printed Airframe",
      body: "Designed all 3D-printed and mechanical quadcopter components in SolidWorks for lightweight structural integrity and rapid lab iteration.",
    },
    {
      lead: "DIY Load-Cell Thrust Test Bench",
      body: "Fabricated a static load-cell thrust measurement rig for repeatable empirical propulsion benchmarking.",
    },
    {
      lead: "Wi-Fi Web Controller (RMIT Showcase)",
      body: "Built a browser-based controller (HTML, CSS, JavaScript) for live wireless throttle testing and telemetry verification—featured on RMIT Vietnam Showcase.",
    },
  ],
  "exp-autotech-intern": [
    {
      lead: "+25% 6-DOF ABB Robot Efficiency",
      body: "Validated and refined Autotech’s proprietary Robotmaster path-generation app as first prototype tester on live deburring trajectories.",
    },
    {
      lead: "ABB RobotStudio & EPSON RC Debugging",
      body: "Calibrated TCP, end-effector mounting, and coordinate system alignment across offline and live industrial robotic cells.",
    },
    {
      lead: "Official AUTOTECH Certification",
      body: "Earned formal certification for industrial robotics prototype validation and project execution.",
    },
  ],
};

interface NodeGeometry {
  id: string;
  /** X coordinate on the 1000x540 SVG canvas */
  x: number;
  /** Y coordinate on the 1000x540 SVG canvas */
  y: number;
  /** Direction of dashed stem & resting label relative to path dot */
  labelPlacement: "above" | "below";
  /** Concise display year for the node header */
  displayYear: string;
  /** Short icon key */
  icon: "arm" | "drone" | "cube" | "gear" | "bot";
}

const NODE_GEOMETRY: Record<string, NodeGeometry> = {
  "exp-autotech-intern": {
    id: "exp-autotech-intern",
    x: 195,
    y: 165,
    labelPlacement: "above",
    displayYear: "2023",
    icon: "arm",
  },
  "exp-rmit-drone": {
    id: "exp-rmit-drone",
    x: 495,
    y: 165,
    labelPlacement: "above",
    displayYear: "2024",
    icon: "drone",
  },
  "exp-hpt": {
    id: "exp-hpt",
    x: 785,
    y: 165,
    labelPlacement: "above",
    displayYear: "2024",
    icon: "cube",
  },
  "exp-autotech-me": {
    id: "exp-autotech-me",
    x: 695,
    y: 395,
    labelPlacement: "below",
    displayYear: "2025",
    icon: "gear",
  },
  "exp-symbotic": {
    id: "exp-symbotic",
    x: 275,
    y: 395,
    labelPlacement: "below",
    displayYear: "2026–Present",
    icon: "bot",
  },
};

const SYMBOTIC_COMPACT_LABELS: Record<string, string> = {
  BUFFER: "Buffer",
  CHRF: "CHRF",
  CC: "CC (15 Sites)",
  CAS: "CAS",
};

/**
 * Continuous serpentine S-curve path in 1000x540 coordinate space:
 * Enters from left -> glides across top row (2023 -> 2024 -> 2024) ->
 * curves smoothly around right bend -> sweeps right-to-left along bottom row (2025 -> 2026–Present).
 */
const S_CURVE_PATH =
  "M 55 165 L 820 165 C 945 165, 945 395, 820 395 L 115 395";

/**
 * Analytical 2-link planar Inverse Kinematics for the thick monochrome 6-DOF robotic arm tracer.
 * Anchored on a rotary turret pedestal inside the S-curve center channel.
 * - When idle: extends straight horizontally to the left to hold the "Career Milestone" ReagaVintage frame.
 * - When hovering or clicking a milestone: smoothly articulates its booms and TCP gripper toward that node.
 */
const ARM_BASE = { x: 565, y: 282 };
/** Rigid upper arm. The forearm is a telescoping actuator so every joint stays physically connected. */
const LINK_1 = 150;
const SLEEVE_LEN = 92;
const MAX_REACH = 372;
const FOREARM_BASE = 130;
const TCP_STANDOFF = 50;

interface ArmPose {
  /** Shoulder angle (deg) of the upper arm */
  a1: number;
  /** Absolute forearm angle (deg) */
  a2: number;
  /** Forearm extension length from elbow to wrist */
  len2: number;
  tcpAngleDeg: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

function poseFromWrist(
  wristX: number,
  wristY: number,
  elbowAngleDeg: number,
  tcpAngleDeg: number
): ArmPose {
  const elbowX = ARM_BASE.x + LINK_1 * Math.cos(rad(elbowAngleDeg));
  const elbowY = ARM_BASE.y + LINK_1 * Math.sin(rad(elbowAngleDeg));
  const dx = wristX - elbowX;
  const dy = wristY - elbowY;
  return {
    a1: elbowAngleDeg,
    a2: (Math.atan2(dy, dx) * 180) / Math.PI,
    len2: Math.hypot(dx, dy),
    tcpAngleDeg,
  };
}

// Idle: elbow lifted slightly, forearm reaching left to hold the plaque.
const IDLE_ARM_POSE: ArmPose = poseFromWrist(322, ARM_BASE.y, 208, 180);

function solveRoboticArmIK(targetX: number, targetY: number): ArmPose {
  const rawDx = targetX - ARM_BASE.x;
  const rawDy = targetY - ARM_BASE.y;
  const rawDist = Math.hypot(rawDx, rawDy) || 1;
  const desiredDist = Math.max(100, Math.min(MAX_REACH, rawDist - TCP_STANDOFF));
  const ux = rawDx / rawDist;
  const uy = rawDy / rawDist;
  const wristX = ARM_BASE.x + ux * desiredDist;
  const wristY = ARM_BASE.y + uy * desiredDist;

  const baseAngleDeg = (Math.atan2(rawDy, rawDx) * 180) / Math.PI;
  const bendSign = rawDx >= 0 ? -1 : 1;
  // Close targets: classic 2-link IK with a fixed forearm. Far targets: forearm telescopes out.
  const cosA = (LINK_1 * LINK_1 + desiredDist * desiredDist - FOREARM_BASE * FOREARM_BASE) /
    (2 * LINK_1 * desiredDist);
  const bend = Math.abs(cosA) >= 1 || desiredDist > LINK_1 + FOREARM_BASE - 10
    ? 6
    : (Math.acos(cosA) * 180) / Math.PI;
  const tcp = (Math.atan2(targetY - wristY, targetX - wristX) * 180) / Math.PI;
  return poseFromWrist(wristX, wristY, baseAngleDeg + bendSign * bend, tcp);
}


function MilestoneIcon({
  icon,
  active,
}: {
  icon: NodeGeometry["icon"];
  active: boolean;
}) {
  const stroke = active ? "#FFFFFF" : "#A3A3A3";

  switch (icon) {
    case "arm":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 transition-colors duration-300"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 20h10" />
          <path d="M7 20v-3h4v3" />
          <path d="M9 17l-3-6 7-5 4 2" />
          <circle cx="6" cy="11" r="1.4" />
          <circle cx="13" cy="6" r="1.4" />
          <path d="M17 8l2-1.5M17 8l1.5 2.2" />
        </svg>
      );
    case "drone":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 transition-colors duration-300"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
          <path d="M9.5 9.5L5.5 5.5M14.5 9.5l4-4M9.5 14.5l-4 4M14.5 14.5l4 4" />
          <circle cx="5" cy="5" r="2.2" />
          <circle cx="19" cy="5" r="2.2" />
          <circle cx="5" cy="19" r="2.2" />
          <circle cx="19" cy="19" r="2.2" />
        </svg>
      );
    case "cube":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 transition-colors duration-300"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      );
    case "gear":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 transition-colors duration-300"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18" />
          <circle cx="12" cy="12" r="6.5" strokeDasharray="3 2.2" />
        </svg>
      );
    case "bot":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0 transition-colors duration-300"
          fill="none"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="9" width="16" height="8" rx="1.5" />
          <path d="M7 9V6.5h10V9" />
          <circle cx="8" cy="19" r="1.5" />
          <circle cx="16" cy="19" r="1.5" />
          <path d="M9 13h6" />
        </svg>
      );
  }
}

/** Shortest-path angle unwrapping so joints never spin the long way round. */
function nearestAngle(current: number, target: number) {
  return current + ((((target - current + 540) % 360) + 360) % 360) - 180;
}

function RoboticArmTracer({
  target,
  isIdle,
}: {
  target: { x: number; y: number } | null;
  isIdle: boolean;
}) {
  const pose = useMemo(
    () => (isIdle || !target ? IDLE_ARM_POSE : solveRoboticArmIK(target.x, target.y)),
    [isIdle, target]
  );

  // Joint-space motion values: positions are derived by forward kinematics,
  // so link lengths stay rigid and joints can never separate.
  const a1 = useMotionValue(IDLE_ARM_POSE.a1);
  const a2 = useMotionValue(IDLE_ARM_POSE.a2);
  const len2 = useMotionValue(IDLE_ARM_POSE.len2);
  const wristRotate = useMotionValue(IDLE_ARM_POSE.tcpAngleDeg);

  useEffect(() => {
    const spring = {
      type: "spring" as const,
      stiffness: 70,
      damping: 17,
      mass: 1.1,
    };
    const controls = [
      animate(a1, nearestAngle(a1.get(), pose.a1), spring),
      animate(a2, nearestAngle(a2.get(), pose.a2), spring),
      animate(len2, pose.len2, { ...spring, damping: 24 }),
      animate(wristRotate, nearestAngle(wristRotate.get(), pose.tcpAngleDeg), spring),
    ];
    return () => controls.forEach((c) => c.stop());
  }, [pose, a1, a2, len2, wristRotate]);

  const elbowX = useTransform(a1, (v) => ARM_BASE.x + LINK_1 * Math.cos(rad(v)));
  const elbowY = useTransform(a1, (v) => ARM_BASE.y + LINK_1 * Math.sin(rad(v)));
  const wristX = useTransform(
    [elbowX, a2, len2],
    ([ex, ang, l]: number[]) => ex + l * Math.cos(rad(ang))
  );
  const wristY = useTransform(
    [elbowY, a2, len2],
    ([ey, ang, l]: number[]) => ey + l * Math.sin(rad(ang))
  );
  const sleeveLen = useTransform(len2, (l) => Math.min(l, SLEEVE_LEN));
  const sleeveX = useTransform(
    [elbowX, a2, sleeveLen],
    ([ex, ang, l]: number[]) => ex + l * Math.cos(rad(ang))
  );
  const sleeveY = useTransform(
    [elbowY, a2, sleeveLen],
    ([ey, ang, l]: number[]) => ey + l * Math.sin(rad(ang))
  );

  const baseX = ARM_BASE.x;
  const baseY = ARM_BASE.y;

  return (
    <g aria-hidden="true">
      {/* Heavy Machined Rotary Pedestal Base */}
      <circle cx={baseX} cy={baseY} r="34" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="2.2" />
      <circle
        cx={baseX}
        cy={baseY}
        r="24"
        fill="#161616"
        stroke="#A3A3A3"
        strokeWidth="1.6"
        strokeDasharray="5 4"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx={baseX + Math.cos(rad(deg)) * 29}
          cy={baseY + Math.sin(rad(deg)) * 29}
          r="1.8"
          fill="#FFFFFF"
        />
      ))}

      {/* Link 2 — telescoping inner rod (drawn first, slides out of the sleeve) */}
      <motion.line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
      <motion.line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="#141414" strokeWidth="7.5" strokeLinecap="round" />
      <motion.line x1={elbowX} y1={elbowY} x2={wristX} y2={wristY} stroke="#A3A3A3" strokeWidth="1.4" strokeDasharray="6 5" />

      {/* Link 2 — outer sleeve housing */}
      <motion.line x1={elbowX} y1={elbowY} x2={sleeveX} y2={sleeveY} stroke="#FFFFFF" strokeWidth="19" strokeLinecap="round" />
      <motion.line x1={elbowX} y1={elbowY} x2={sleeveX} y2={sleeveY} stroke="#141414" strokeWidth="13.5" strokeLinecap="round" />
      <motion.line x1={elbowX} y1={elbowY} x2={sleeveX} y2={sleeveY} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

      {/* Link 1 — rigid upper boom */}
      <motion.line x1={baseX} y1={baseY} x2={elbowX} y2={elbowY} stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
      <motion.line x1={baseX} y1={baseY} x2={elbowX} y2={elbowY} stroke="#141414" strokeWidth="18" strokeLinecap="round" />
      <motion.line
        x1={baseX}
        y1={baseY}
        x2={elbowX}
        y2={elbowY}
        stroke="#D4D4D4"
        strokeWidth="2.6"
        strokeDasharray="10 6"
        strokeLinecap="round"
      />

      {/* Shoulder Servo Housing */}
      <circle cx={baseX} cy={baseY} r="15" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="2.6" />
      <circle cx={baseX} cy={baseY} r="5.2" fill="#FFFFFF" />

      {/* Elbow Articulated Servo Bearing */}
      <motion.g style={{ x: elbowX, y: elbowY }}>
        <circle cx="0" cy="0" r="14" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="7" fill="#1A1A1A" stroke="#A3A3A3" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
      </motion.g>

      {/* Wrist Axis + Precision Parallel Gripper / TCP Tip */}
      <motion.g style={{ x: wristX, y: wristY }}>
        <motion.g style={{ rotate: wristRotate, scale: 1.2 }}>
          <circle cx="0" cy="0" r="8.5" fill="#0D0D0D" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="0" cy="0" r="2.6" fill="#FFFFFF" />
          <rect x="7" y="-7.5" width="11" height="15" rx="1.5" fill="#141414" stroke="#FFFFFF" strokeWidth="2.2" />
          <path
            d="M 18 -7 L 27 -10.5 L 33 -6 M 18 7 L 27 10.5 L 33 6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {!isIdle ? (
            <line x1="18" y1="0" x2="31" y2="0" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="2.5 2.5" />
          ) : null}
        </motion.g>
      </motion.g>
    </g>
  );
}

function InlineSymboticSop({
  selectedStep,
  onSelectStep,
  prefix,
}: {
  selectedStep: number;
  onSelectStep: (idx: number) => void;
  prefix: string;
}) {
  const activeLevel = SYMBOTIC_PROGRESSION[selectedStep];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mt-7 border-t border-[#262626] pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF]">
          Symbotic 4-Tier SOP Progression
        </p>
        <span className="tabular-nums-editorial text-[14px] font-semibold uppercase tracking-[0.12em] text-[#A3A3A3]">
          Step 0{activeLevel.step} / 04 · {activeLevel.scopeBadge}
        </span>
      </div>

      {/* Scrollable 4-Tier SOP Matrix Table (graceful horizontal scroll on mobile) */}
      <div className="mt-4 overflow-x-auto pb-1">
        <table
          aria-label="Symbotic 4-tier SOP progression overview"
          className="w-full min-w-[580px] border-collapse text-left"
        >
          <thead>
            <tr className="border-b border-[#262626] text-[13px] uppercase tracking-[0.14em] text-[#737373]">
              <th scope="col" className="py-2.5 pr-4 font-semibold">
                Tier
              </th>
              <th scope="col" className="py-2.5 pr-4 font-semibold">
                Operational Scope
              </th>
              <th scope="col" className="py-2.5 pr-4 font-semibold">
                Systems Focus
              </th>
              <th scope="col" className="py-2.5 font-semibold">
                Outcome
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {SYMBOTIC_PROGRESSION.map((lvl, idx) => {
              const isSelected = idx === selectedStep;
              const label = SYMBOTIC_COMPACT_LABELS[lvl.code] ?? lvl.shortLabel;

              return (
                <tr
                  key={lvl.code}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectStep(idx);
                  }}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[#151515] text-[#FFFFFF]"
                      : "text-[#A3A3A3] hover:bg-[#111111] hover:text-[#E5E5E5]"
                  }`}
                >
                  <td className="whitespace-nowrap py-3 pr-4 align-top">
                    <span
                      className={`inline-flex items-center gap-2 text-[14px] uppercase tracking-[0.12em] ${
                        isSelected ? "font-bold text-[#FFFFFF]" : "font-normal"
                      }`}
                    >
                      <span
                        className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSelected ? "bg-[#FFFFFF]" : "bg-[#404040]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="tabular-nums-editorial opacity-70">
                        0{lvl.step}
                      </span>
                      <span>{label}</span>
                    </span>
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 align-top text-[14px] text-[#D4D4D4]">
                    {lvl.scopeBadge}
                  </td>
                  <td className="py-3 pr-4 align-top text-[14px] leading-snug text-[#A3A3A3]">
                    {lvl.systemsFocus.slice(0, 3).join(" · ")}
                  </td>
                  <td className="py-3 align-top text-[14px] italic leading-snug text-[#A3A3A3]">
                    {lvl.operationalOutcome}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Inline Horizontally Scrollable SOP Tab Switcher */}
      <div className="mt-5 overflow-x-auto border-b border-[#262626]">
        <div
          role="tablist"
          aria-label="Symbotic SOP progression tiers"
          className="flex min-w-max flex-nowrap items-center gap-x-6 pb-2.5"
        >
          {SYMBOTIC_PROGRESSION.map((lvl, idx) => {
            const isSelected = idx === selectedStep;
            const label = SYMBOTIC_COMPACT_LABELS[lvl.code] ?? lvl.shortLabel;

            return (
              <button
                key={lvl.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStep(idx);
                }}
                className={`relative whitespace-nowrap pb-1 text-[14px] uppercase tracking-[0.13em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                  isSelected
                    ? "font-bold text-[#FFFFFF]"
                    : "font-normal text-[#737373] hover:text-[#D4D4D4]"
                }`}
              >
                <span className="tabular-nums-editorial mr-1.5 opacity-70">
                  0{lvl.step}
                </span>
                <span>{label}</span>
                {isSelected ? (
                  <motion.span
                    layoutId={`${prefix}-sop-underline`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[11px] h-[2px] bg-[#FFFFFF]"
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeLevel.code}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <h4 className="text-lg font-bold text-[#FFFFFF]">
              {activeLevel.title}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#D4D4D4]">
              {activeLevel.summary}
            </p>
          </div>
          <div className="border-t border-[#262626] pt-4 md:col-span-7 md:border-l md:border-t-0 md:pl-5 md:pt-0">
            <ul className="space-y-1.5 text-sm leading-relaxed text-[#D4D4D4]">
              {activeLevel.responsibilities.map((resp) => (
                <li key={resp} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]"
                    aria-hidden="true"
                  />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-[#A3A3A3]">
              <strong className="font-bold uppercase tracking-[0.12em] text-[#FFFFFF]">
                Outcome:{" "}
              </strong>
              <span className="italic text-[#E5E5E5]">
                {activeLevel.operationalOutcome}
              </span>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function MilestoneDossierPanel({
  item,
  selectedSymboticStep,
  onSelectSymboticStep,
  onClose,
  prefix,
}: {
  item: ExperienceItem;
  selectedSymboticStep: number;
  onSelectSymboticStep: (idx: number) => void;
  onClose?: () => void;
  prefix: string;
}) {
  const highlights = STRUCTURED_HIGHLIGHTS[item.id];

  return (
    <div className="border-t-2 border-[#FFFFFF] pt-7">
      {/* Top Row: Clear Title, Role, Metadata & Close Button */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#262626] pb-6 md:flex-row md:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
            <span className="tabular-nums-editorial inline-flex items-center gap-1.5 text-[#FFFFFF]">
              <Calendar className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
              {item.period}
            </span>
            <span aria-hidden="true" className="text-[#525252]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
              {item.location}
            </span>
            {item.badge ? (
              <>
                <span aria-hidden="true" className="text-[#525252]">
                  ·
                </span>
                <span className="font-bold text-[#FFFFFF]">{item.badge}</span>
              </>
            ) : null}
          </div>

          <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#FFFFFF] sm:text-4xl">
            {item.company}
          </h3>
          <p className="mt-1.5 text-base font-semibold tracking-wide text-[#D4D4D4] sm:text-lg">
            {item.role}
          </p>
        </div>

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close experience details"
            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap border border-neutral-700 px-3 py-1.5 text-[14px] font-semibold uppercase tracking-[0.14em] text-[#D4D4D4] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Main Content Body: Clear 2-Column Hierarchy (Overview Left | Bold Key Deliverables Right) */}
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#A3A3A3]">
            Role Overview
          </p>
          <p className="mt-2.5 text-base leading-relaxed text-[#E5E5E5]">
            {item.summary}
          </p>

          {item.externalLink ? (
            <div className="mt-5">
              <a
                href={item.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#FFFFFF] bg-[#0A0A0A] px-4 py-2 text-[14px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0A0A0A]"
              >
                <span>{item.externalLink.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>

        <div className="border-t border-[#262626] pt-5 md:col-span-7 md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF]">
            Key Impact &amp; Deliverables
          </p>

          <ul className="mt-3.5 space-y-3.5">
            {highlights
              ? highlights.map((entry) => (
                  <li
                    key={entry.lead}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-[19px]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-[#FFFFFF]">
                        {entry.lead}:{" "}
                      </strong>
                      {entry.body}
                    </span>
                  </li>
                ))
              : item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-[19px]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
          </ul>
        </div>
      </div>

      {/* Symbotic 4-Tier SOP Switcher */}
      {item.hasSymboticLevels ? (
        <InlineSymboticSop
          selectedStep={selectedSymboticStep}
          onSelectStep={onSelectSymboticStep}
          prefix={prefix}
        />
      ) : null}
    </div>
  );
}

export function ExperienceLedger() {
  // Click-only reveal state (null = resting minimal diagram, no accidental hover popups)
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Subtle pointer aim for robotic arm when hovering a milestone
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedSymboticStep, setSelectedSymboticStep] = useState(0);

  useEffect(() => {
    if (!selectedId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId]);

  const desktopTimelineRef = useRef<HTMLDivElement | null>(null);
  const mobileTimelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 82%", "end 65%"],
  });
  const smoothMobilePath = useSpring(mobileProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const selectedItem =
    CHRONOLOGICAL_EXPERIENCE.find((item) => item.id === selectedId) ?? null;

  // Idle when neither hovering nor clicking a milestone: arm extends straight left holding "Career Milestone"
  const activeTargetId = hoveredId ?? selectedId;
  const isArmIdle = activeTargetId === null;
  const armTarget = activeTargetId ? NODE_GEOMETRY[activeTargetId] : null;

  const hasSelection = selectedId !== null;

  return (
    <section
      id="experience"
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
            <p className="tabular-nums-editorial text-[14px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3] sm:text-[15px]">
              02 / Experience
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-5xl">
              Field Operations, CAD &amp; Automation
            </h2>
          </div>
        </motion.div>

        {/* DESKTOP (md+): Open Winding S-Curve Path + Thick 6-DOF Robotic Arm Tracer */}
        <div
          ref={desktopTimelineRef}
          onMouseLeave={() => setHoveredId(null)}
          className="relative hidden md:block"
        >
          <div className="relative mx-auto mb-28 mt-24 aspect-[1000/540] w-full max-w-[980px] min-h-[480px] lg:mb-32">
            {/* Continuous Winding S-Curve SVG + Thick Robotic Arm Tracer */}
            <svg
              viewBox="0 0 1000 540"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Base Serpentine Track */}
              <path
                d={S_CURVE_PATH}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Origin & Terminal Arrow Accents */}
              <circle cx="55" cy="165" r="3.5" fill="#737373" />
              <path
                d="M 127 388 L 113 395 L 127 402"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />

              {/* Dashed Vertical Connector Stems & Milestone Dots on the Curve */}
              {CHRONOLOGICAL_EXPERIENCE.map((item) => {
                const geo = NODE_GEOMETRY[item.id];
                const isSelected = selectedId === item.id;
                const isHovered = hoveredId === item.id;
                const isActive = isSelected || isHovered;
                const isDimmed = hasSelection && !isSelected && !isHovered;
                const stemEndY =
                  geo.labelPlacement === "above" ? geo.y - 34 : geo.y + 34;

                return (
                  <g
                    key={`stem-${item.id}`}
                    style={{
                      opacity: isDimmed ? 0.28 : 1,
                      transition: "opacity 280ms ease",
                    }}
                  >
                    <line
                      x1={geo.x}
                      y1={geo.y}
                      x2={geo.x}
                      y2={stemEndY}
                      stroke={isActive ? "#FFFFFF" : "#666666"}
                      strokeWidth={isActive ? "1.8" : "1.25"}
                      strokeDasharray="3 3"
                    />
                    {isSelected ? (
                      <circle
                        cx={geo.x}
                        cy={geo.y}
                        r="13"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                        opacity="0.6"
                      />
                    ) : null}
                    <circle
                      cx={geo.x}
                      cy={geo.y}
                      r={isSelected ? 6.5 : isHovered ? 5.5 : 4.5}
                      fill={isSelected ? "#FFFFFF" : "#0A0A0A"}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}

              {/* Thick 6-DOF Monochrome Robotic Arm Tracer */}
              <RoboticArmTracer
                target={armTarget ? { x: armTarget.x, y: armTarget.y } : null}
                isIdle={isArmIdle}
              />
            </svg>

            {/* Idle Plaque Held Straight Left by the Robotic Gripper ("Career Milestone" in ReagaVintage) */}
            <div>
              {true ? (
                <div
                  key="idle-career-milestone-plaque"
                  style={{
                    right: `calc(${((1000 - 322) / 1000) * 100}% + 120px)`,
                    top: `${(ARM_BASE.y / 540) * 100}%`,
                  }}
                  className="pointer-events-none absolute z-10 -translate-y-1/2"
                >
                  <div className="relative flex items-center">
                    <div className="relative px-1 text-right">
                      <p className="font-reaga whitespace-nowrap text-xl font-normal tracking-wider text-white lg:text-3xl xl:text-[2.25rem]">
                        Career Milestone
                      </p>
                      <p className="tabular-nums-editorial mt-1 whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3] lg:text-[14px]">
                        2023 — Present
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* 5 Floating Click-to-Inspect Milestone Nodes (No Boxes) */}
            {CHRONOLOGICAL_EXPERIENCE.map((item) => {
              const geo = NODE_GEOMETRY[item.id];
              const isSelected = selectedId === item.id;
              const isHovered = hoveredId === item.id;
              const isDimmed = hasSelection && !isSelected && !isHovered;

              const leftPercent = `${(geo.x / 1000) * 100}%`;
              const isAbove = geo.labelPlacement === "above";

              const anchorStyle = isAbove
                ? {
                    left: leftPercent,
                    bottom: `${((540 - (geo.y - 40)) / 540) * 100}%`,
                  }
                : {
                    left: leftPercent,
                    top: `${((geo.y + 40) / 540) * 100}%`,
                  };

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-expanded={isSelected}
                  style={anchorStyle}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() =>
                    setHoveredId((cur) => (cur === item.id ? null : cur))
                  }
                  onClick={() =>
                    setSelectedId((cur) => (cur === item.id ? null : item.id))
                  }
                  animate={{
                    scale: isSelected ? 1.07 : isHovered ? 1.03 : 1,
                    opacity: isDimmed ? 0.3 : 1,
                  }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`group absolute -translate-x-1/2 cursor-pointer text-center outline-none focus-visible:underline ${
                    isSelected ? "z-20" : "z-10"
                  }`}
                >
                  <div className="flex w-44 flex-col items-center lg:w-52 xl:w-56">
                    <div className="flex items-center gap-1.5">
                      <MilestoneIcon
                        icon={geo.icon}
                        active={isSelected || isHovered}
                      />
                      <span
                        className={`tabular-nums-editorial whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.14em] transition-colors lg:text-[14px] ${
                          isSelected || isHovered
                            ? "text-[#FFFFFF]"
                            : "text-[#A3A3A3]"
                        }`}
                      >
                        {geo.displayYear}
                      </span>
                    </div>

                    <span
                      className={`mt-1 block text-base font-bold leading-tight tracking-tight transition-colors lg:text-lg xl:text-xl ${
                        isSelected || isHovered
                          ? "text-[#FFFFFF]"
                          : "text-[#E5E5E5]"
                      }`}
                    >
                      {item.shortLabel}
                    </span>

                    <span className="mt-0.5 block text-[13px] font-normal leading-snug text-[#A3A3A3] lg:text-[14px]">
                      {item.role}
                    </span>

                    <span
                      className={`mt-1 block whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.14em] transition-opacity lg:text-[13px] ${
                        isSelected
                          ? "text-[#FFFFFF] opacity-100"
                          : isHovered
                            ? "text-[#D4D4D4] opacity-100"
                            : "text-[#737373] opacity-70 group-focus-visible:opacity-100"
                      }`}
                    >
                      {isSelected ? "Active · Click to close" : "Click to inspect"}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Click-Revealed Open Editorial Dossier Directly Below the Unobstructed S-Curve */}
          <AnimatePresence mode="wait">
            {selectedItem ? (
              <motion.div
                key={`desktop-dossier-${selectedItem.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6"
              >
                <MilestoneDossierPanel
                  item={selectedItem}
                  selectedSymboticStep={selectedSymboticStep}
                  onSelectSymboticStep={setSelectedSymboticStep}
                  onClose={() => setSelectedId(null)}
                  prefix="desktop"
                />
              </motion.div>
            ) : (
              <motion.div
                key="desktop-hint-bar"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex items-center justify-between border-t border-[#262626] pt-4 text-[14px] uppercase tracking-[0.16em] text-[#737373]"
              >
                <span className="tabular-nums-editorial font-semibold">
                  2023 → 2026–Present Trajectory
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* MOBILE (< md): Single Vertical Winding Line on Left + Click-to-Open Nodes on Right */}
        <div ref={mobileTimelineRef} className="relative pl-10 md:hidden">
          <svg
            viewBox="0 0 36 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-2 left-0 top-2 h-[calc(100%-16px)] w-8"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 18 0 C 6 75, 30 150, 18 225 C 6 300, 30 375, 18 450 C 6 525, 24 565, 18 600"
              stroke="#333333"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M 18 0 C 6 75, 30 150, 18 225 C 6 300, 30 375, 18 450 C 6 525, 24 565, 18 600"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: smoothMobilePath }}
            />
          </svg>

          <div className="divide-y divide-[#262626]">
            {CHRONOLOGICAL_EXPERIENCE.map((item) => {
              const geo = NODE_GEOMETRY[item.id];
              const isOpen = selectedId === item.id;
              const isDimmed = selectedId !== null && !isOpen;

              return (
                <div
                  key={`mobile-${item.id}`}
                  className={`relative py-6 transition-opacity duration-300 first:pt-2 ${
                    isDimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[26px] top-8 h-3 w-3 rounded-full border-2 border-white transition-colors ${
                      isOpen ? "bg-white" : "bg-[#0A0A0A]"
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setSelectedId((cur) => (cur === item.id ? null : item.id))
                    }
                    className="w-full text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <MilestoneIcon icon={geo.icon} active={isOpen} />
                      <span className="tabular-nums-editorial text-xs font-bold uppercase tracking-[0.18em] text-[#A3A3A3]">
                        {geo.displayYear}
                      </span>
                    </div>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#FFFFFF]">
                      {item.shortLabel}
                    </h3>
                    <p className="mt-0.5 text-sm font-normal text-[#A3A3A3]">
                      {item.role}
                    </p>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key={`mobile-detail-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5">
                          <MilestoneDossierPanel
                            item={item}
                            selectedSymboticStep={selectedSymboticStep}
                            onSelectSymboticStep={setSelectedSymboticStep}
                            prefix="mobile"
                          />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
