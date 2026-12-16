/**
 * Single Source of Truth — Portfolio Data & Media Registry
 * --------------------------------------------------------
 * Drop real screenshots (.png, .jpg, .webp) or demo videos (.mp4) into `public/media/`
 * matching the `src` paths below, and place your CV PDF at `public/CV_HanToPhong.pdf`.
 * Missing media files automatically render clean monochrome architectural placeholders
 * with zero broken image icons.
 */

export type ShowcaseCategory =
  | "All"
  | "Simulation & 3D"
  | "Mechanical & CAD"
  | "Tool Prototyping";

export type ProjectCategory = Exclude<ShowcaseCategory, "All">;

export type SchematicVariant =
  | "ros2-gazebo"
  | "cloud-gui"
  | "cad-machinery"
  | "drone-rig"
  | "metaverse-3d"
  | "abb-robot";

export interface MediaAsset {
  id: string;
  type: "image" | "video";
  src: string;
  dropPath: string;
  alt: string;
  caption: string;
  placeholderTitle: string;
  placeholderSubtitle: string;
  poster?: string;
}

export interface ImpactComparisonState {
  tabLabel: string;
  headline: string;
  metric: string;
  summary: string;
  bullets: string[];
}

export interface ProjectImpactToggle {
  title: string;
  before: ImpactComparisonState;
  after: ImpactComparisonState;
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  type: "image" | "video";
  alt?: string;
  poster?: string;
}

export interface ProjectDeepDive {
  challenge: string;
  approach: string;
  solution: string;
  measurableImpact: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  organization: string;
  role: string;
  timeline: string;
  location: string;
  metricBadge: string;
  highlightNote?: string;
  brief: string;
  highlights: string[];
  summary: string;
  problem: string;
  action: string;
  impact: string;
  deepDive: ProjectDeepDive;
  tags: string[];
  schematicVariant: SchematicVariant;
  impactToggle?: ProjectImpactToggle;
  externalLink?: {
    label: string;
    url: string;
  };
  media: MediaAsset[];
  gallery?: ProjectGalleryItem[];
}

export interface SymboticLevel {
  step: number;
  code: string;
  shortLabel: string;
  levelLabel: string;
  title: string;
  scopeBadge: string;
  summary: string;
  responsibilities: string[];
  systemsFocus: string[];
  operationalOutcome: string;
}

export interface IntroPillar {
  id: "hardware" | "robotics" | "simulation";
  code: string;
  label: string;
  statement: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: "bot" | "wrench" | "layers" | "terminal";
  skills: string[];
}

export interface LanguageEntry {
  name: string;
  proficiency: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  shortLabel: string;
  shortPeriod: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  badge?: string;
  summary: string;
  highlights: string[];
  hasSymboticLevels?: boolean;
  externalLink?: {
    label: string;
    url: string;
  };
}

export interface SectionIndexItem {
  id: string;
  code: string;
  label: string;
}

export const SECTION_INDEX: SectionIndexItem[] = [
  { id: "intro", code: "01", label: "Intro" },
  { id: "experience", code: "02", label: "Experience" },
  { id: "work", code: "03", label: "Proof of Work" },
  { id: "stack", code: "04", label: "Stack" },
  { id: "contact", code: "05", label: "Contact" },
];

export const PROFILE = {
  brandMark: "HAN TO PHONG",
  name: "Han To Phong",
  alias: "Chris Han",
  title:
    "Mechatronics, Robotics & Automation Engineer | Simulation & Workflow Tooling",
  statusLabel: "Open to Robotics & Simulation Roles",
  location: "Thu Duc City, Ho Chi Minh City, Vietnam",
  email: "hantophong@gmail.com",
  phone: "+84 966962721",
  linkedin: "https://www.linkedin.com/in/chris-han-286756262/",
  github: "https://github.com/ChrisHan-Dev",
  cvPath: "/CV_HanToPhong.pdf",
  cvFileName: "CV_HanToPhong.pdf",
  education: {
    degree: "B.E. Mechatronics, Robotics, and Automation Engineering",
    institution: "RMIT University Vietnam",
    period: "Oct 2020 – Oct 2024",
    location: "Ho Chi Minh City, Vietnam",
  },
} as const;

export const INTRO_CONTENT = {
  displayName: "HAN TO PHONG",
  displayAlias: "(CHRIS HAN)",
  profession: "Mechatronics, Robotics & Automation Engineer",
  subtitle:
    "Optimizing real-world automation, building operator tools, and simulating Digital Twins.",
  ctaExplore: "Explore",
  bottomMeta: "Thu Duc City, HCMC · RMIT University Vietnam",
} as const;

export const INTRO_PILLARS: IntroPillar[] = [
  {
    id: "hardware",
    code: "01",
    label: "Hardware & CAD",
    statement: "SolidWorks assemblies, DFM packages, and credited machine base design.",
  },
  {
    id: "robotics",
    code: "02",
    label: "Multi-Site Robotics",
    statement: "4-level SOP operations across 15 warehouse sites & Collision Avoidance.",
  },
  {
    id: "simulation",
    code: "03",
    label: "Simulation & Tools",
    statement: "90%-accurate ROS 2 / Gazebo Digital Twins & deployed Cloud GUI utilities.",
  },
];

export const SYMBOTIC_PROGRESSION: SymboticLevel[] = [
  {
    step: 1,
    code: "BUFFER",
    shortLabel: "Buffer",
    levelLabel: "Level 01",
    title: "Buffer Operations",
    scopeBadge: "Cell Entry & Alignment",
    summary:
      "Box alignment verification and upstream abnormality handling to keep induction and buffer lanes moving cleanly within strict SOP thresholds.",
    responsibilities: [
      "Diagnose and resolve box alignment anomalies before they propagate into downstream transfer cells.",
      "Execute standardized recovery sequences with zero safety or quality violations.",
      "Establish spatial intuition for package flow cadence and automated cell timing.",
    ],
    systemsFocus: ["Buffer Lanes", "Box Alignment", "SOP Recovery", "Flow Continuity"],
    operationalOutcome:
      "Maintained clean, repeatable abnormality handling fundamentals at the cell entry boundary.",
  },
  {
    step: 2,
    code: "CHRF",
    shortLabel: "CHRF",
    levelLabel: "Level 02",
    title: "CHRF — Robot Systems",
    scopeBadge: "Sensors & Actuators",
    summary:
      "Remote fault triage covering autonomous robot abnormalities, onboard sensor triggers, and electro-mechanical actuator states.",
    responsibilities: [
      "Interpret live robot telemetry to isolate sensor faults, actuator stalls, and mechanical obstructions.",
      "Execute precise teleoperation maneuvers to return stalled bots to autonomous routing.",
      "Document recurring fault signatures to inform workflow simplification utilities.",
    ],
    systemsFocus: ["Robot Telemetry", "Sensors & Actuators", "Fault Triage", "Teleoperation"],
    operationalOutcome:
      "Bridged mechanical hardware intuition with real-time autonomous robot recovery.",
  },
  {
    step: 3,
    code: "CC",
    shortLabel: "CC (15 Sites)",
    levelLabel: "Level 03",
    title: "CC — Multi-Site Coordination",
    scopeBadge: "15 Warehouse Sites",
    summary:
      "Monitoring, prioritizing, and coordinating autonomous robot fleets simultaneously across 15 active warehouse sites.",
    responsibilities: [
      "Balance high-priority exception queues across 15 concurrent automated distribution centers.",
      "Coordinate bot routing and intervention timing so localized delays do not cascade into bottlenecks.",
      "Independently built and deployed Cloud GUI productivity tooling to trim repetitive lookups.",
    ],
    systemsFocus: ["15 Active Sites", "Fleet Monitoring", "Queue Prioritization", "Cloud GUI"],
    operationalOutcome:
      "Sustained multi-site fleet throughput while shipping self-made operator productivity tools.",
  },
  {
    step: 4,
    code: "CAS",
    shortLabel: "CAS (Collision Avoidance)",
    levelLabel: "Level 04",
    title: "CAS — Collision Avoidance",
    scopeBadge: "Critical Safety & Flow",
    summary:
      "Rapid Collision Avoidance Scenario (CAS) resolution in real-time coordination with on-site warehouse teams to prevent collisions and line bottlenecks.",
    responsibilities: [
      "Lead high-stakes Collision Avoidance interventions under strict safety and response-time protocols.",
      "Coordinate directly with on-site operations and maintenance technicians to verify clearances and safe re-entry.",
      "Authored ROS 2 / Gazebo visual demos and onboarding guides to accelerate SOP-compliant handling.",
    ],
    systemsFocus: [
      "Collision Avoidance (CAS)",
      "On-Site Coordination",
      "Zero-Collision Safety",
      "Bottleneck Prevention",
    ],
    operationalOutcome:
      "Prevented robot collisions and severe line stoppages across high-density automated decks.",
  },
];

export const EXPERIENCE_LEDGER: ExperienceItem[] = [
  {
    id: "exp-symbotic",
    index: "01",
    shortLabel: "Symbotic",
    shortPeriod: "2026–Present",
    role: "Robotic Teleoperator Specialist",
    company: "Symbotic",
    period: "Jan 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    isCurrent: true,
    badge: "4-Level SOP Certified · 15 Sites",
    summary:
      "Progressed through all four certified operational tiers—from cell-level buffer handling to multi-site fleet coordination and live Collision Avoidance—while shipping personal Cloud GUI tools and a 90%-accurate ROS 2 / Gazebo simulation.",
    highlights: [
      "Certified across all 4 SOP tiers: Buffer (alignment), CHRF (robot sensors/actuators), CC (15-site fleet coordination), and CAS (real-time Collision Avoidance with on-site teams).",
      "Built AI-assisted (“vibe”) coded productivity utilities and independently deployed them into Symbotic’s Cloud GUI as a personal internal product.",
      "Self-taught ROS 2 and Gazebo to build a 90%-accurate factory robot replica, recording clear onboarding walkthroughs that reduce handling time within SOPs.",
    ],
    hasSymboticLevels: true,
  },
  {
    id: "exp-autotech-me",
    index: "02",
    shortLabel: "Autotech Machinery",
    shortPeriod: "2025",
    role: "Mechanical Design Engineer",
    company: "Autotech Machinery Jsc.",
    period: "Apr 2025 – Sep 2025",
    location: "Binh Duong, Vietnam",
    badge: "Machine Base Credit",
    summary:
      "End-to-end SolidWorks 3D design for large automated industrial machinery, vendor actuator integration, and fabrication-ready DFM deliverables.",
    highlights: [
      "Modeled full SolidWorks 3D assemblies for large automated frames, jigs, fixtures, and inspection machines, optimizing layout and automation workflows.",
      "Evaluated and modified vendor CAD hardware from SMC and MISUMI (hydraulic motors, linear actuators, precision metal blocks) to ensure fit compatibility.",
      "Integrated HMI panels, E-Boxes, servos, pneumatics, and safety gates, delivering complete DFM packages, BOMs, and final assembly drawings—credited for machine base design.",
    ],
  },
  {
    id: "exp-hpt",
    index: "03",
    shortLabel: "HPT Vietnam",
    shortPeriod: "2024",
    role: "3D / Frontend Developer",
    company: "HPT Vietnam Corporation",
    period: "Jul 2024 – Sep 2024",
    location: "Ho Chi Minh City, Vietnam",
    badge: "Live Multi-User 3D",
    summary:
      "Authored interactive Blender 3D scenes for a live multi-user virtual space alongside hand-coded live chat and administrative interfaces.",
    highlights: [
      "Created and optimized 3D metaverse environments in Blender deployed on a live multi-user server with light ReactJS integration.",
      "Hand-coded a live chat interface and administrative dashboard using HTML, CSS, basic TypeScript, and Java without AI coding assistance.",
    ],
  },
  {
    id: "exp-rmit-drone",
    index: "04",
    shortLabel: "RMIT Drone",
    shortPeriod: "2024",
    role: "Mechanical Designer (Drone Project)",
    company: "RMIT University Vietnam",
    period: "Jul 2024 – Sep 2024",
    location: "Ho Chi Minh City, Vietnam",
    badge: "RMIT Showcase",
    summary:
      "Mechatronics capstone combining a SolidWorks 3D-printed quadcopter airframe, a DIY load-cell thrust test bench, and a browser-based Wi-Fi controller.",
    highlights: [
      "Designed all 3D-printed and mechanical airframe components in SolidWorks for lightweight structural integrity and rapid lab iteration.",
      "Fabricated a DIY load-cell thrust measurement rig for repeatable static propulsion benchmarking.",
      "Built a Wi-Fi web controller (HTML, CSS, JavaScript) for live wireless throttle testing and telemetry verification—featured on RMIT Vietnam Showcase.",
    ],
    externalLink: {
      label: "RMIT Vietnam Showcase",
      url: "https://www.rmitvn-showcase.com/recordbreakers",
    },
  },
  {
    id: "exp-autotech-intern",
    index: "05",
    shortLabel: "Autotech Intern",
    shortPeriod: "2023",
    role: "Project Development Intern",
    company: "Autotech Machinery Jsc.",
    period: "Mar 2023 – May 2023",
    location: "Bac Ninh, Vietnam",
    badge: "AUTOTECH Certified · +25%",
    summary:
      "First hands-on prototype tester for Autotech’s proprietary Robotmaster application and offline cell debugger across ABB and EPSON industrial robots.",
    highlights: [
      "Boosted 6-DOF ABB deburring robot efficiency by 25% by validating and refining Autotech’s proprietary Robotmaster path-generation app on live prototypes.",
      "Debugged ABB RobotStudio and EPSON RC robotic cells covering TCP calibration, end-effector mounting, and coordinate system alignment.",
      "Earned the official AUTOTECH Certification for industrial robotics project execution.",
    ],
  },
];

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  "All",
  "Simulation & 3D",
  "Mechanical & CAD",
  "Tool Prototyping",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ros2-gazebo-sim",
    index: "01",
    slug: "ros2-gazebo-factory-simulation",
    title: "ROS 2 & Gazebo Factory Simulation (90% Accuracy)",
    category: "Simulation & 3D",
    year: "2026",
    organization: "Symbotic · Self-Initiated",
    role: "Robotic Teleoperator Specialist / Simulation Builder",
    timeline: "Jan 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    metricBadge: "90% Factory Accuracy",
    highlightNote: "SOP-Compliant Onboarding Guide",
    brief:
      "New teleoperators faced steep spatial reasoning curves learning multi-bot recovery rules solely from static text SOPs. Self-taught ROS 2 and Gazebo to build a 90%-accurate factory robot replica with visual walkthroughs that cut operator handling time within strict SOP compliance.",
    highlights: [
      "90%-accurate ROS 2 & Gazebo warehouse deck and autonomous robot kinematics replica.",
      "Recorded repeatable visual recovery clips and SOP tips & tricks that cut live handling time.",
    ],
    summary:
      "Self-taught ROS 2 & Gazebo replica of Symbotic warehouse operations built to record repeatable visual demos and an onboarding tips & tricks guide that cuts handling time within SOPs.",
    problem:
      "New teleoperators faced steep spatial reasoning curves when learning multi-bot recovery rules and edge-case clearances solely from static text documentation, prolonging live incident handling time.",
    action:
      "Self-taught ROS 2 and Gazebo from scratch to model a 90%-accurate simulated warehouse deck and robot kinematics, recording repeatable recovery scenarios for a structured onboarding guide.",
    impact:
      "Converted abstract SOP text into repeatable visual demonstrations—cutting operator handling time without compromising safety compliance while building an industrial Digital Twin foundation.",
    deepDive: {
      challenge:
        "Onboarding teleoperators across high-density automated decks required translating written SOP clauses and 2D diagrams into real-time 3D spatial decisions. Rare multi-bot obstructions and Collision Avoidance clearances could not be rehearsed safely on live warehouse hardware.",
      approach:
        "Self-taught ROS 2 and Gazebo from the ground up, decomposing real warehouse deck geometry, bot kinematics, and buffer/transfer lane clearances into modular simulation assets aligned with production floor rules.",
      solution:
        "Built a 90%-accurate factory robot simulation environment capable of staging edge-case abnormalities on demand, and recorded structured visual walkthroughs plus an SOP-compliant tips & tricks onboarding guide.",
      measurableImpact:
        "Delivered a repeatable visual training sandbox at 90% physical fidelity that shortens live incident handling time while maintaining full SOP safety compliance and establishing a reusable Digital Twin foundation.",
    },
    tags: [
      "ROS 2",
      "Gazebo",
      "Digital Twin",
      "Warehouse Robotics",
      "SOP Training",
      "3D Simulation",
    ],
    schematicVariant: "ros2-gazebo",
    impactToggle: {
      title: "Onboarding & Exception Handling Workflow",
      before: {
        tabLabel: "Before: Manual Text SOPs",
        headline: "Static text documentation & steep live spatial learning",
        metric: "Text-Only Ramp",
        summary:
          "Operators had to mentally translate 2D diagrams and written SOP paragraphs into live 3D multi-bot deck clearances under shift pressure.",
        bullets: [
          "High spatial guesswork on rare multi-bot exception states",
          "Longer handling times while cross-checking SOP text mid-incident",
          "No safe sandbox to replay Collision Avoidance clearances visually",
        ],
      },
      after: {
        tabLabel: "After: 90% Gazebo Onboarding",
        headline: "Visual ROS 2 / Gazebo factory replica & demo playbook",
        metric: "90% Sim Fidelity",
        summary:
          "Repeatable 3D simulation recordings show exact bot kinematics, clearance tolerances, and SOP-compliant recovery sequences before live shifts.",
        bullets: [
          "90%-accurate warehouse deck and autonomous robot motion replica",
          "Faster operator handling time backed by visual tips & tricks clips",
          "Zero risk to live warehouse hardware while training complex scenarios",
        ],
      },
    },
    media: [
      {
        id: "ros2-demo-video",
        type: "video",
        src: "/media/ros2-gazebo-sim-demo.mp4",
        dropPath: "public/media/ros2-gazebo-sim-demo.mp4",
        alt: "ROS 2 and Gazebo factory robot simulation demo recording",
        caption:
          "Recorded ROS 2 / Gazebo simulation run demonstrating warehouse bot recovery paths and clearance checks.",
        placeholderTitle: "ROS 2 & Gazebo Factory Replica — Video Demo Slot",
        placeholderSubtitle:
          "Drop your recorded MP4 walkthrough into public/media/ros2-gazebo-sim-demo.mp4 to enable native playback.",
        poster: "/media/ros2-gazebo-sim-overview.png",
      },
      {
        id: "ros2-overview-img",
        type: "image",
        src: "/media/ros2-gazebo-sim-overview.png",
        dropPath: "public/media/ros2-gazebo-sim-overview.png",
        alt: "ROS 2 Gazebo warehouse deck layout screenshot",
        caption:
          "Simulated warehouse cell geometry and robot kinematic state view used in the onboarding guide.",
        placeholderTitle: "Simulation Deck & Telemetry Snapshot",
        placeholderSubtitle:
          "Drop a PNG/JPG screenshot into public/media/ros2-gazebo-sim-overview.png to display here.",
      },
    ],
    gallery: [
      {
        src: "/media/ros2-gazebo-sim-overview.png",
        caption:
          "Simulated warehouse cell geometry and robot kinematic state view used in the SOP onboarding guide.",
        type: "image",
        alt: "ROS 2 Gazebo warehouse deck layout screenshot",
      },
      {
        src: "/media/ros2-gazebo-sim-demo.mp4",
        caption:
          "Looping ROS 2 / Gazebo recovery clip showing bot clearance checks and exception handling cadence.",
        type: "video",
        poster: "/media/ros2-gazebo-sim-overview.png",
      },
    ],
  },
  {
    id: "cloud-gui-tools",
    index: "02",
    slug: "symbotic-cloud-gui-productivity-tools",
    title: "Cloud GUI Productivity Tools (Symbotic)",
    category: "Tool Prototyping",
    year: "2026",
    organization: "Symbotic",
    role: "Tool Builder & Robotic Teleoperator Specialist",
    timeline: "Jan 2026 – Present",
    location: "Ho Chi Minh City, Vietnam",
    metricBadge: "Cloud GUI Deployed",
    highlightNote: "Independently Shipped Internal Product",
    brief:
      "Managing live exceptions across 15 warehouse sites involved repetitive manual lookups and fragmented UI clicks that slowed every shift intervention. Prototyped focused AI-assisted workflow utilities and independently deployed them inside Symbotic’s Cloud GUI as a live internal product.",
    highlights: [
      "Independently built and deployed as a personal internal product inside Symbotic’s Cloud GUI.",
      "Eliminates repetitive cross-site lookups to cut handling seconds while preserving SOP accuracy.",
    ],
    summary:
      "AI-assisted (“vibe”) coded workflow tools built to eliminate repetitive operator friction and independently deployed into Symbotic’s Cloud GUI as a personal productivity product.",
    problem:
      "Coordinating live exceptions across 15 warehouse sites involved repetitive manual lookups and fragmented UI steps that added avoidable seconds to every handled incident.",
    action:
      "Prototyped focused, operator-first web utilities using AI-assisted (“vibe”) coding workflows, iterating directly on real shift bottlenecks and deploying them independently into the Cloud GUI.",
    impact:
      "Shipped as a live personal internal product inside Symbotic’s Cloud GUI, streamlining repetitive actions and cutting operator handling time while maintaining strict SOP accuracy.",
    deepDive: {
      challenge:
        "During high-concurrency multi-site teleoperation across 15 active distribution centers, routine triage required repetitive manual clicks and context switches across separate interface views, compounding cognitive load over long shifts.",
      approach:
        "Mapped the highest-frequency operator friction points directly from live floor shifts and used rapid AI-assisted (“vibe”) prototyping in HTML, CSS, JavaScript, and TypeScript to validate lightweight workflow shortcuts.",
      solution:
        "Engineered and independently deployed a cohesive set of operator productivity utilities directly into Symbotic’s Cloud GUI, collapsing multi-step lookups into fast, SOP-safe interactions.",
      measurableImpact:
        "Operates as a shipped personal internal tool inside the live Cloud GUI, trimming repetitive handling seconds per incident without introducing workflow risk or deviating from certified SOP protocols.",
    },
    tags: [
      "AI-Assisted Prototyping",
      "Cloud GUI",
      "JavaScript / TypeScript",
      "HTML / CSS",
      "Workflow Automation",
      "Operator UX",
    ],
    schematicVariant: "cloud-gui",
    impactToggle: {
      title: "Operator Workflow Impact",
      before: {
        tabLabel: "Before: Manual Workflow",
        headline: "Repetitive multi-tab checks across 15 warehouse sites",
        metric: "Manual UI Steps",
        summary:
          "Routine incident triage required repetitive manual cross-checking across separate interface panels under high queue concurrency.",
        bullets: [
          "Extra clicks and context switches per handled exception",
          "Higher cognitive load when juggling 15 simultaneous warehouse queues",
          "Friction accumulated across hundreds of daily teleoperation events",
        ],
      },
      after: {
        tabLabel: "After: Cloud GUI Tool",
        headline: "Independently deployed Cloud GUI productivity suite",
        metric: "Live Internal Tool",
        summary:
          "Custom operator utilities embedded directly inside the Cloud GUI collapse repetitive steps into fast, SOP-safe actions.",
        bullets: [
          "Independently prototyped and deployed into the live Cloud GUI",
          "Directly trims repetitive handling seconds while preserving SOP checks",
          "Built rapidly via AI-assisted (“vibe”) engineering tied to real floor needs",
        ],
      },
    },
    media: [
      {
        id: "cloud-gui-screenshot",
        type: "image",
        src: "/media/symbotic-cloud-gui-tools.png",
        dropPath: "public/media/symbotic-cloud-gui-tools.png",
        alt: "Cloud GUI productivity tools interface overview",
        caption:
          "Sanitized interface view of the custom operator productivity utilities deployed inside the Cloud GUI.",
        placeholderTitle: "Cloud GUI Productivity Suite — Screenshot Slot",
        placeholderSubtitle:
          "Drop a redacted UI screenshot into public/media/symbotic-cloud-gui-tools.png to replace this plate.",
      },
      {
        id: "cloud-gui-video",
        type: "video",
        src: "/media/symbotic-cloud-gui-demo.mp4",
        dropPath: "public/media/symbotic-cloud-gui-demo.mp4",
        alt: "Cloud GUI workflow demo video",
        caption:
          "Workflow comparison demonstrating streamlined operator actions inside the Cloud GUI tool.",
        placeholderTitle: "Operator Workflow Walkthrough — Video Slot",
        placeholderSubtitle:
          "Drop an MP4 clip into public/media/symbotic-cloud-gui-demo.mp4 for interactive playback.",
      },
    ],
    gallery: [
      {
        src: "/media/symbotic-cloud-gui-demo.mp4",
        caption:
          "Operator workflow walkthrough comparing manual multi-panel triage against the deployed Cloud GUI shortcut.",
        type: "video",
        poster: "/media/symbotic-cloud-gui-tools.png",
      },
      {
        src: "/media/symbotic-cloud-gui-tools.png",
        caption:
          "Sanitized view of the internal Cloud GUI utility interface designed for rapid multi-site reference.",
        type: "image",
        alt: "Cloud GUI productivity tools interface overview",
      },
    ],
  },
  {
    id: "autotech-machinery",
    index: "03",
    slug: "autotech-automated-machinery-machine-base",
    title: "Large Automated Machinery & Machine Base (Autotech)",
    category: "Mechanical & CAD",
    year: "2025",
    organization: "Autotech Machinery Jsc.",
    role: "Mechanical Design Engineer",
    timeline: "Apr 2025 – Sep 2025",
    location: "Binh Duong, Vietnam",
    metricBadge: "Machine Base Credit",
    highlightNote: "Full DFM, BOM & Assembly Drawings",
    brief:
      "Large industrial automation lines require clash-free coordination between structural frames, multi-vendor actuators, electrical cabinets, and safety gates. Modeled complete SolidWorks 3D assemblies with modified SMC/MISUMI hardware and full DFM packages—earning formal credit for the machine base design.",
    highlights: [
      "Formally credited for the primary automated machine base structural design.",
      "Modified SMC & MISUMI vendor CAD and integrated HMI, E-Box, servos, pneumatics, and safety gates.",
    ],
    summary:
      "SolidWorks 3D assemblies for large automated frames, jigs, fixtures, and inspection machines—covering SMC/MISUMI vendor CAD modification, HMI/E-Box/pneumatics integration, and final DFM drawings.",
    problem:
      "Large industrial automation lines demand millimeter-accurate coordination between structural bases, vendor actuators, electrical cabinets, and safety gates—where CAD interference causes costly fabrication rework.",
    action:
      "Designed full SolidWorks 3D assemblies (frames, jigs, fixtures, inspection machines), modified SMC & MISUMI vendor CAD models (hydraulic motors, linear actuators, metal blocks) for compatibility, and integrated HMI, E-Box, servos, pneumatics, and safety gates.",
    impact:
      "Delivered complete fabrication-ready DFM packages, structured BOMs, and final assembly drawings—earning formal engineering credit for the primary machine base design.",
    deepDive: {
      challenge:
        "Integrating large automated inspection machines, structural bases, and custom jigs across multiple hardware suppliers introduced mounting clashes, tight cable/pneumatic clearances, and high shop-floor rework risk if tolerances were not verified upfront.",
      approach:
        "Structured full top-down SolidWorks 3D assemblies, systematically auditing and modifying vendor CAD models from SMC and MISUMI (hydraulic motors, linear actuators, precision metal blocks) to ensure mechanical fit and serviceability.",
      solution:
        "Completed unified 3D mechanical layouts incorporating HMI stations, E-Boxes, servo drives, pneumatic manifolds, and safety gate interlocks, followed by machining-ready DFM drawings and structured Bills of Materials.",
      measurableImpact:
        "Released fabrication-ready DFM packages, BOMs, and final assembly documentation with clean subsystem clearances, earning formal engineering credit for the primary machine base design.",
    },
    tags: [
      "SolidWorks 3D",
      "DFM & BOMs",
      "SMC & MISUMI",
      "Pneumatics & Servos",
      "HMI / E-Box / Safety Gates",
      "Assembly Drawings",
    ],
    schematicVariant: "cad-machinery",
    impactToggle: {
      title: "CAD-to-Fabrication Integration",
      before: {
        tabLabel: "Before: Unmodified Vendor CAD",
        headline: "Off-the-shelf vendor parts with frame & routing clashes",
        metric: "Fit & Clearance Risk",
        summary:
          "Raw catalog models from multiple suppliers did not align directly with custom mounting plates, E-Box clearances, or safety gate interlocks.",
        bullets: [
          "Mounting interference across SMC & MISUMI actuators and metal blocks",
          "Uncoordinated pneumatic routing, HMI access, and servo cabling space",
          "High risk of shop-floor rework without unified DFM tolerances",
        ],
      },
      after: {
        tabLabel: "After: Credited DFM Package",
        headline: "Fabrication-ready machine base, BOM & full sub-assemblies",
        metric: "Machine Base Credit",
        summary:
          "Every structural frame, modified vendor model, and electrical/pneumatic subsystem verified together in SolidWorks prior to release.",
        bullets: [
          "Formally credited for primary automated machine base structural design",
          "Clean integration of HMI, E-Box, servos, pneumatics, and safety gates",
          "Complete DFM drawings and structured BOMs ready for machining",
        ],
      },
    },
    media: [
      {
        id: "autotech-base-cad",
        type: "image",
        src: "/media/autotech-machine-base-cad.png",
        dropPath: "public/media/autotech-machine-base-cad.png",
        alt: "SolidWorks 3D assembly of automated machine base and frame",
        caption:
          "SolidWorks assembly highlighting the credited machine base structure, mounting plates, and vendor actuator interfaces.",
        placeholderTitle: "SolidWorks Machine Base Assembly — Render Slot",
        placeholderSubtitle:
          "Drop a SolidWorks render or technical drawing into public/media/autotech-machine-base-cad.png.",
      },
      {
        id: "autotech-line-detail",
        type: "image",
        src: "/media/autotech-automation-line.png",
        dropPath: "public/media/autotech-automation-line.png",
        alt: "Automated inspection station with HMI, E-Box, and safety gate integration",
        caption:
          "Sub-assembly integration showing HMI placement, pneumatic routing, E-Box clearance, and safety gate interlocks.",
        placeholderTitle: "Automation Line & Sub-Assembly Detail",
        placeholderSubtitle:
          "Drop an additional CAD export or photo into public/media/autotech-automation-line.png.",
      },
    ],
    gallery: [
      {
        src: "/media/autotech-automation-line.png",
        caption:
          "Sub-assembly detail showing HMI placement, pneumatic routing, E-Box clearance, and safety gate interlocks.",
        type: "image",
        alt: "Automated inspection station with HMI, E-Box, and safety gate integration",
      },
      {
        src: "/media/autotech-machine-base-cad.png",
        caption:
          "Primary credited machine base structure and modified SMC/MISUMI actuator mounting interfaces.",
        type: "image",
        alt: "SolidWorks 3D assembly of automated machine base and frame",
      },
    ],
  },
  {
    id: "rmit-drone-rig",
    index: "04",
    slug: "rmit-3d-printed-drone-load-cell-rig",
    title: "3D-Printed Drone & Load-Cell Thrust Rig (RMIT)",
    category: "Mechanical & CAD",
    year: "2024",
    organization: "RMIT University Vietnam",
    role: "Mechanical Designer (Drone Project)",
    timeline: "Jul 2024 – Sep 2024",
    location: "Ho Chi Minh City, Vietnam",
    metricBadge: "RMIT Showcase",
    highlightNote: "CAD + Load-Cell Rig + Wi-Fi Controller",
    brief:
      "Validating thrust-to-weight margins on custom 3D-printed quadcopter frames required lightweight CAD paired with repeatable bench measurements. Designed the full SolidWorks airframe, fabricated a DIY load-cell thrust rig, and built a Wi-Fi web controller—featured on the RMIT Vietnam Showcase.",
    highlights: [
      "Featured on the official RMIT Vietnam Showcase (RecordBreakers) capstone exhibition.",
      "Closed-loop mechatronics build: SolidWorks 3D-printed airframe, DIY load-cell rig & Wi-Fi web UI.",
    ],
    summary:
      "End-to-end SolidWorks design of a 3D-printed quadcopter airframe paired with a DIY load-cell thrust measurement rig and a browser-based Wi-Fi web controller.",
    problem:
      "Validating thrust-to-weight margins on custom 3D-printed airframes required both lightweight mechanical CAD and a safe, repeatable bench setup to measure real propulsion output.",
    action:
      "Modeled all 3D-printed and mechanical airframe parts in SolidWorks, built a DIY load-cell thrust testing rig for static propulsion benchmarking, and developed an HTML/CSS/JS Wi-Fi web controller.",
    impact:
      "Delivered an end-to-end hardware-and-software capstone featured on the official RMIT Vietnam Showcase (RecordBreakers), closing the loop from CAD to measured thrust and wireless control.",
    deepDive: {
      challenge:
        "3D-printed drone structures demand careful stiffness-to-weight balance, and relying on motor datasheet estimates alone was insufficient for verifying real thrust margins safely inside a university lab.",
      approach:
        "Iterated on print-friendly SolidWorks airframe components for rapid lab fabrication while engineering a dedicated static thrust bench around a load-cell sensor to capture empirical propulsion curves.",
      solution:
        "Combined the 3D-printed quadcopter airframe, DIY load-cell thrust test rig, and a browser-based Wi-Fi controller (HTML, CSS, JavaScript) enabling live wireless throttle sweeps and telemetry verification.",
      measurableImpact:
        "Delivered a complete CAD-to-hardware-to-control capstone selected for the official RMIT Vietnam Showcase (RecordBreakers), validating mechanical margins with repeatable bench data.",
    },
    tags: [
      "SolidWorks",
      "3D Printing",
      "Load-Cell Test Rig",
      "Wi-Fi Web Controller",
      "HTML / CSS / JS",
      "Mechatronics",
    ],
    schematicVariant: "drone-rig",
    externalLink: {
      label: "Visit RMIT Showcase",
      url: "https://www.rmitvn-showcase.com/recordbreakers",
    },
    media: [
      {
        id: "rmit-drone-photo",
        type: "image",
        src: "/media/rmit-drone-thrust-rig.png",
        dropPath: "public/media/rmit-drone-thrust-rig.png",
        alt: "3D-printed drone assembly and DIY load-cell thrust testing rig",
        caption:
          "SolidWorks CAD airframe alongside the physical 3D-printed prototype and load-cell thrust bench.",
        placeholderTitle: "3D-Printed Drone & Thrust Bench — Photo Slot",
        placeholderSubtitle:
          "Drop your CAD render or lab test photo into public/media/rmit-drone-thrust-rig.png.",
      },
      {
        id: "rmit-wifi-ui",
        type: "image",
        src: "/media/rmit-drone-wifi-controller.png",
        dropPath: "public/media/rmit-drone-wifi-controller.png",
        alt: "Browser-based Wi-Fi web controller for drone testing",
        caption:
          "Custom HTML/CSS/JS Wi-Fi web controller built for live throttle testing and telemetry readout.",
        placeholderTitle: "Wi-Fi Web Controller Interface",
        placeholderSubtitle:
          "Drop a screenshot of the web controller UI into public/media/rmit-drone-wifi-controller.png.",
      },
    ],
    gallery: [
      {
        src: "/media/rmit-drone-wifi-controller.png",
        caption:
          "Custom HTML/CSS/JS Wi-Fi web controller built for live wireless throttle testing and telemetry readout.",
        type: "image",
        alt: "Browser-based Wi-Fi web controller for drone testing",
      },
      {
        src: "/media/rmit-drone-thrust-rig.png",
        caption:
          "3D-printed SolidWorks airframe assembly mounted alongside the DIY load-cell static thrust rig.",
        type: "image",
        alt: "3D-printed drone assembly and DIY load-cell thrust testing rig",
      },
    ],
  },
  {
    id: "hpt-metaverse-portal",
    index: "05",
    slug: "hpt-3d-metaverse-admin-portal",
    title: "3D Metaverse & Admin Portal (HPT Vietnam)",
    category: "Simulation & 3D",
    year: "2024",
    organization: "HPT Vietnam Corporation",
    role: "3D / Frontend Developer",
    timeline: "Jul 2024 – Sep 2024",
    location: "Ho Chi Minh City, Vietnam",
    metricBadge: "Live Multi-User 3D",
    highlightNote: "Hand-Coded (No AI Assistance)",
    brief:
      "Serving interactive 3D spaces to concurrent browser users required optimized Blender assets alongside responsive moderation tools. Authored Blender 3D environments deployed on a live multi-user server with light ReactJS integration and hand-coded the live chat and admin dashboard without AI assistance.",
    highlights: [
      "Optimized Blender 3D virtual scenes deployed to a live multi-user server with ReactJS integration.",
      "Hand-coded live chat interface and administrative portal in HTML, CSS, basic TypeScript, and Java.",
    ],
    summary:
      "Blender 3D virtual environments deployed on a live multi-user server with light ReactJS integration, accompanied by a hand-coded live chat interface and admin dashboard (HTML, CSS, basic TypeScript, Java).",
    problem:
      "Running a multi-user browser 3D space required lightweight Blender scene geometry for real-time rendering paired with responsive moderation chat and administrative controls.",
    action:
      "Authored and optimized 3D scenes in Blender for a live multi-user server with light ReactJS integration, and manually coded the live chat and admin dashboard using HTML, CSS, basic TypeScript, and Java.",
    impact:
      "Delivered a live multi-user 3D platform with integrated chat and admin tooling—building real-time 3D scene optimization skills directly transferable to industrial Digital Twins.",
    deepDive: {
      challenge:
        "Deploying rich architectural 3D environments inside browser sessions for multiple simultaneous users requires strict polygon and asset optimization so frame rates stay smooth alongside real-time chat and admin controls.",
      approach:
        "Modeled and streamlined Blender 3D scenes specifically for web delivery, pairing lightweight ReactJS integration with hand-authored frontend and backend portal interfaces without relying on AI code generation.",
      solution:
        "Shipped interactive Blender 3D spaces running on a live multi-user server alongside a custom live chat client and administrative dashboard built with HTML, CSS, basic TypeScript, and Java.",
      measurableImpact:
        "Launched a working multi-user 3D virtual space with integrated administration and chat, establishing real-time 3D optimization fundamentals directly applicable to robotics and Digital Twin visualization.",
    },
    tags: [
      "Blender 3D",
      "Multi-User Server",
      "ReactJS",
      "TypeScript",
      "Java",
      "HTML / CSS",
    ],
    schematicVariant: "metaverse-3d",
    media: [
      {
        id: "hpt-blender-scene",
        type: "image",
        src: "/media/hpt-metaverse-blender.png",
        dropPath: "public/media/hpt-metaverse-blender.png",
        alt: "Blender 3D multi-user virtual environment scene",
        caption:
          "3D architectural environment authored in Blender and served inside the live multi-user web platform.",
        placeholderTitle: "Blender 3D Metaverse Environment — Render Slot",
        placeholderSubtitle:
          "Drop your Blender viewport or live 3D capture into public/media/hpt-metaverse-blender.png.",
      },
      {
        id: "hpt-admin-portal",
        type: "image",
        src: "/media/hpt-admin-dashboard.png",
        dropPath: "public/media/hpt-admin-dashboard.png",
        alt: "Live chat and admin dashboard web portal",
        caption:
          "Hand-coded live chat and administration portal built with HTML, CSS, basic TypeScript, and Java.",
        placeholderTitle: "Admin Dashboard & Live Chat UI",
        placeholderSubtitle:
          "Drop a portal screenshot into public/media/hpt-admin-dashboard.png.",
      },
    ],
    gallery: [
      {
        src: "/media/hpt-admin-dashboard.png",
        caption:
          "Hand-coded live chat and administration portal built with HTML, CSS, basic TypeScript, and Java.",
        type: "image",
        alt: "Live chat and admin dashboard web portal",
      },
      {
        src: "/media/hpt-metaverse-blender.png",
        caption:
          "Real-time optimized Blender 3D architectural environment deployed on the live multi-user server.",
        type: "image",
        alt: "Blender 3D multi-user virtual environment scene",
      },
    ],
  },
  {
    id: "autotech-abb-robot",
    index: "06",
    slug: "autotech-6dof-abb-robot-path-optimization",
    title: "6-DOF ABB Robot Path Optimization (Autotech Intern)",
    category: "Simulation & 3D",
    year: "2023",
    organization: "Autotech Machinery Jsc.",
    role: "Project Development Intern",
    timeline: "Mar 2023 – May 2023",
    location: "Bac Ninh, Vietnam",
    metricBadge: "25% Efficiency Gain",
    highlightNote: "AUTOTECH Certified · First Prototype Tester",
    brief:
      "Offline 6-DOF ABB deburring paths suffered from suboptimal joint transitions and recurring TCP/coordinate misalignments on prototype cells. As first prototype tester for Autotech’s proprietary Robotmaster app, validated trajectories and debugged ABB RobotStudio & EPSON RC cells to unlock a 25% efficiency gain.",
    highlights: [
      "Verified 25% efficiency gain on 6-DOF ABB deburring trajectories as first prototype tester.",
      "Calibrated TCP, end-effectors, and coordinate frames in ABB RobotStudio & EPSON RC — AUTOTECH Certified.",
    ],
    summary:
      "Boosted 6-DOF ABB deburring robot efficiency by 25% as first tester on Autotech’s proprietary Robotmaster application, alongside ABB RobotStudio & EPSON RC TCP/coordinate debugging.",
    problem:
      "Conventional offline path programming for 6-DOF ABB deburring trajectories produced inefficient joint transitions and recurring TCP/coordinate frame mismatches on live industrial prototypes.",
    action:
      "Served as first prototype tester validating and refining Autotech’s proprietary Robotmaster path-generation app, while debugging ABB RobotStudio and EPSON RC cells across TCP calibration, end-effectors, and coordinate systems.",
    impact:
      "Achieved a verified +25% efficiency gain on 6-DOF ABB deburring trajectories, accelerated internal tool validation, and earned the official AUTOTECH Certification.",
    deepDive: {
      challenge:
        "Conventional offline programming for 6-DOF ABB deburring robots produced jerky wrist transitions along complex part contours and recurring TCP or base-coordinate mismatches when transferring programs to live prototypes.",
      approach:
        "Acted as the first hands-on prototype tester for Autotech’s proprietary Robotmaster path-generation application, systematically benchmarking generated trajectories against baseline cycles while auditing cell kinematics in ABB RobotStudio and EPSON RC.",
      solution:
        "Refined Robotmaster path parameters for smoother 6-DOF joint motion and resolved TCP calibration, end-effector mounting offsets, and coordinate system alignment issues across ABB and EPSON industrial cells.",
      measurableImpact:
        "Unlocked a verified 25% efficiency gain on 6-DOF ABB deburring cycles, accelerated internal validation of the proprietary Robotmaster workflow, and earned the official AUTOTECH Certification.",
    },
    tags: [
      "ABB RobotStudio",
      "Robotmaster",
      "EPSON RC",
      "6-DOF Path Planning",
      "TCP & End-Effector",
      "AUTOTECH Certified",
    ],
    schematicVariant: "abb-robot",
    impactToggle: {
      title: "6-DOF ABB Deburring Trajectory Benchmark",
      before: {
        tabLabel: "Before: Baseline Path (20%)",
        headline: "Unoptimized offline paths & TCP frame drift",
        metric: "Baseline Trajectory",
        summary:
          "Manual path teaching and uncalibrated coordinate transforms left 20–25% cycle throughput on the table during prototype deburring runs.",
        bullets: [
          "Suboptimal 6-DOF wrist orientation transitions along complex contours",
          "Recurring TCP and end-effector alignment errors in RobotStudio / EPSON RC",
          "Slower iteration loop before proprietary Robotmaster validation",
        ],
      },
      after: {
        tabLabel: "After: +25% Robotmaster Path",
        headline: "Validated Robotmaster trajectories & calibrated TCP frames",
        metric: "+25% Robot Efficiency",
        summary:
          "First-tester validation of Autotech’s proprietary Robotmaster app paired with clean TCP/coordinate debugging unlocked a 25% efficiency lift.",
        bullets: [
          "Verified +25% efficiency improvement on 6-DOF ABB deburring cycles",
          "Clean TCP calibration & end-effector alignment across ABB & EPSON RC",
          "Awarded official AUTOTECH Certification on prototype delivery",
        ],
      },
    },
    media: [
      {
        id: "abb-path-video",
        type: "video",
        src: "/media/autotech-abb-robotmaster.mp4",
        dropPath: "public/media/autotech-abb-robotmaster.mp4",
        alt: "6-DOF ABB deburring robot trajectory simulation in Robotmaster",
        caption:
          "Optimized 6-DOF ABB deburring path simulation demonstrating smoother joint transitions and 25% cycle efficiency gain.",
        placeholderTitle: "6-DOF ABB Path Simulation — Video Slot",
        placeholderSubtitle:
          "Drop your Robotmaster / RobotStudio recording into public/media/autotech-abb-robotmaster.mp4.",
        poster: "/media/autotech-abb-robotstudio.png",
      },
      {
        id: "abb-studio-img",
        type: "image",
        src: "/media/autotech-abb-robotstudio.png",
        dropPath: "public/media/autotech-abb-robotstudio.png",
        alt: "ABB RobotStudio and EPSON RC TCP debugging workspace",
        caption:
          "TCP calibration, end-effector alignment, and coordinate frame verification inside ABB RobotStudio / EPSON RC.",
        placeholderTitle: "ABB RobotStudio & EPSON RC Debugging",
        placeholderSubtitle:
          "Drop a simulation screenshot or AUTOTECH certificate preview into public/media/autotech-abb-robotstudio.png.",
      },
    ],
    gallery: [
      {
        src: "/media/autotech-abb-robotstudio.png",
        caption:
          "TCP calibration, end-effector alignment, and coordinate frame verification inside ABB RobotStudio & EPSON RC.",
        type: "image",
        alt: "ABB RobotStudio and EPSON RC TCP debugging workspace",
      },
      {
        src: "/media/autotech-abb-robotmaster.mp4",
        caption:
          "6-DOF ABB deburring trajectory clip demonstrating the +25% Robotmaster efficiency improvement.",
        type: "video",
        poster: "/media/autotech-abb-robotstudio.png",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  if (index === -1) {
    return PROJECTS[0];
  }
  return PROJECTS[(index + 1) % PROJECTS.length];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "robotics-sim",
    code: "01",
    eyebrow: "SIMULATION & FLEET OPS",
    title: "Robotics & Simulation",
    description:
      "Offline industrial cell simulation, kinematics calibration, and live multi-site warehouse teleoperation.",
    icon: "bot",
    skills: [
      "ROS 2",
      "Gazebo",
      "ABB RobotStudio",
      "Robotmaster",
      "EPSON RC",
      "TCP & End-Effector Calibration",
      "Warehouse Teleoperation (SOP / CAS)",
    ],
  },
  {
    id: "mechanical-cad",
    code: "02",
    eyebrow: "DESIGN TO FABRICATION",
    title: "Mechanical & CAD",
    description:
      "End-to-end SolidWorks assemblies, vendor CAD adaptation, and shop-floor fabrication deliverables.",
    icon: "wrench",
    skills: [
      "SolidWorks (3D Assemblies)",
      "DFM & Engineering Drawings",
      "BOMs & Machine Base Design",
      "SMC & MISUMI Hardware Integration",
      "3D Printing & Prototyping",
      "HMI / E-Box / Servos / Pneumatics",
    ],
  },
  {
    id: "3d-design",
    code: "03",
    eyebrow: "VISUALIZATION & ASSETS",
    title: "3D & Design",
    description:
      "Interactive 3D scene modeling and clean visual documentation for technical walkthroughs.",
    icon: "layers",
    skills: ["Blender", "Photoshop", "Canva", "PowerPoint"],
  },
  {
    id: "tool-prototyping",
    code: "04",
    eyebrow: "AI-ASSISTED WORKFLOWS",
    title: "Tool Prototyping (AI-Assisted)",
    description:
      "Rapidly prototyping and deploying practical web utilities that simplify operator workflows.",
    icon: "terminal",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "ReactJS (Basic)",
      "TypeScript (Basic)",
      "Java (Basic)",
      "GitHub",
      "AI-Assisted (“Vibe”) Prototyping",
    ],
  },
];

export const LANGUAGES: LanguageEntry[] = [
  {
    name: "English",
    proficiency: "IELTS 6.5",
    detail: "Technical documentation, multi-site SOP coordination & global engineering teams",
  },
  {
    name: "Vietnamese",
    proficiency: "Native",
    detail: "Full native technical & cross-functional communication",
  },
];
