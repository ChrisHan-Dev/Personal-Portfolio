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
  | "Mechanical & CAD";

export type ProjectCategory = Exclude<ShowcaseCategory, "All">;

export type SchematicVariant =
  | "ros2-gazebo"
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

export interface ProjectDocumentationItem {
  code: string;
  title: string;
  detail: string;
}

export interface ProjectDocumentationSummary {
  eyebrow: string;
  title: string;
  items: ProjectDocumentationItem[];
  ndaNote?: string;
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
  documentationSummary?: ProjectDocumentationSummary;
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
    label: "Simulation & 3D",
    statement: "90%-accurate ROS 2 / Gazebo Digital Twins & SOP-compliant visual walkthroughs.",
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
    ],
    systemsFocus: ["15 Active Sites", "Fleet Monitoring", "Queue Prioritization"],
    operationalOutcome:
      "Sustained multi-site fleet throughput and response-time targets across 15 concurrent distribution centers.",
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
      "Progressed through all four certified operational tiers—from cell-level buffer handling to multi-site fleet coordination and live Collision Avoidance—while building a 90%-accurate ROS 2 / Gazebo simulation.",
    highlights: [
      "Certified across all 4 SOP tiers: Buffer (alignment), CHRF (robot sensors/actuators), CC (15-site fleet coordination), and CAS (real-time Collision Avoidance with on-site teams).",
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
        alt: "ROS 2 and Gazebo factory robot simulation pipeline diagram",
        caption:
          "ROS 2 & Gazebo simulation pipeline illustrating URDF world modeling, topic graph orchestration, kinematics control loop, and SOP telemetry validation.",
        placeholderTitle: "ROS 2 & Gazebo Simulation Pipeline",
        placeholderSubtitle:
          "URDF / Gazebo world → ROS 2 topic graph → kinematics control loop → SOP validation.",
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
          "Simulated warehouse geometry and robot kinematic verification.",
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
    id: "autotech-machinery",
    index: "02",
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
        id: "autotech-robotic-cell",
        type: "image",
        src: "/media/autotech-2025/autotech-robotic-cell.jpg",
        dropPath: "public/media/autotech-2025/autotech-robotic-cell.jpg",
        alt: "SolidWorks 3D assembly of enclosed 6-DOF automated robotic cell",
        caption:
          "Enclosed 6-DOF automated robotic cell integrating safety perimeter gates, HMI panel, signal tower, and multi-station rotary fixtures.",
        placeholderTitle: "Enclosed 6-DOF Robotic Cell — CAD Render",
        placeholderSubtitle:
          "SolidWorks full-cell assembly with HMI, safety enclosure, and machine base.",
      },
      {
        id: "autotech-laser-station-enclosed",
        type: "image",
        src: "/media/autotech-2025/autotech-laser-station-enclosed.jpg",
        dropPath: "public/media/autotech-2025/autotech-laser-station-enclosed.jpg",
        alt: "Automated laser marking and inspection workstation with safety hood and cabinet base",
        caption:
          "Automated laser marking and inspection workstation featuring an enclosed safety hood, HMI display, E-stop console, and structural cabinet base.",
        placeholderTitle: "Laser Marking & Inspection Station",
        placeholderSubtitle: "Enclosed workstation with machine base and operator controls.",
      },
      {
        id: "autotech-vision-gantry",
        type: "image",
        src: "/media/autotech-2025/autotech-vision-gantry.jpg",
        dropPath: "public/media/autotech-2025/autotech-vision-gantry.jpg",
        alt: "3-axis Cartesian gantry with optical vision inspection camera and linear actuators",
        caption:
          "3-axis Cartesian vision inspection gantry with overhead camera FOV, SMC linear actuators, cable drag chains, and precision part tray.",
        placeholderTitle: "3-Axis Vision Inspection Gantry",
        placeholderSubtitle: "SolidWorks assembly of Cartesian motion and vision module.",
      },
      {
        id: "autotech-dual-shuttle-gantry",
        type: "image",
        src: "/media/autotech-2025/autotech-dual-shuttle-gantry.jpg",
        dropPath: "public/media/autotech-2025/autotech-dual-shuttle-gantry.jpg",
        alt: "Dual-shuttle automated assembly station with safety light curtains and jigs",
        caption:
          "Dual-shuttle automated gantry station equipped with safety light curtains, linear rail shuttles, and custom clamping jigs on a machined base plate.",
        placeholderTitle: "Dual-Shuttle Automated Gantry",
        placeholderSubtitle: "Dual linear shuttle fixtures with safety light curtains.",
      },
    ],
    gallery: [
      {
        src: "/media/autotech-2025/autotech-laser-station-open.jpg",
        caption:
          "Open-frame CAD view of the laser marking workstation exposing internal linear rails, precision fixture jigs, and Z-axis adjustment column.",
        type: "image",
        alt: "Open-frame CAD view of automated laser marking workstation",
      },
      {
        src: "/media/autotech-2025/autotech-stickering-machine.jpg",
        caption:
          "Automated inline stickering machine with conveyor transport, dual-reel label dispenser head, and motor-driven base cabinet.",
        type: "image",
        alt: "Automated inline stickering machine SolidWorks assembly",
      },
      {
        src: "/media/autotech-2025/autotech-pneumatic-press-unit.jpg",
        caption:
          "Vertical Pneumatic Press Unit — linear guide slide, pressing cylinder assembly, protective guarding, and integrated control module.",
        type: "image",
        alt: "Vertical Pneumatic Press Unit SolidWorks 3D assembly",
      },
      {
        src: "/media/autotech-2025/autotech-rotary-optical-jigs.jpg",
        caption:
          "Multi-station rotary optical inspection fixtures with precision micrometer adjustment stages and transparent protective housings.",
        type: "image",
        alt: "Multi-station rotary optical inspection fixtures CAD view",
      },
    ],
    documentationSummary: {
      eyebrow: "Engineering Deliverables",
      title: "Engineering Documentation & DFM Summary",
      items: [
        {
          code: "01",
          title: "GD&T & Tolerance Discipline",
          detail:
            "Established machining datums, dowel-pin alignment tolerances, flatness/perpendicularity callouts, and clearance stack-ups across structural bases and precision fixtures.",
        },
        {
          code: "02",
          title: "Design for Manufacturing (DFM)",
          detail:
            "Applied machining-friendly plate thicknesses, tool-clearance chamfers, fastener standardization, and serviceable guard access to reduce fabrication cost and rework.",
        },
        {
          code: "03",
          title: "Modular Sub-Assembly Architecture",
          detail:
            "Organized top-down SolidWorks assemblies isolating welded machine bases, linear gantries, pneumatic press stations, HMI consoles, E-Boxes, and safety interlocks.",
        },
        {
          code: "04",
          title: "Structured Procurement BOM Workflow",
          detail:
            "Compiled hierarchical multi-level Bills of Materials separating custom-machined components from adapted SMC and MISUMI catalog parts for purchasing handoff.",
        },
      ],
      ndaNote:
        "Detailed DFM drawings, STEP assemblies, and supplier BOMs are omitted due to NDA.",
    },
  },
  {
    id: "rmit-drone-rig",
    index: "03",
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
        id: "rmit-mini-drone-prototype",
        type: "image",
        src: "/media/rmit-drone/rmit-mini-drone-prototype.jpg",
        dropPath: "public/media/rmit-drone/rmit-mini-drone-prototype.jpg",
        alt: "Top-down view of the 3D-printed Mini Drone Prototype with custom soldered control PCB",
        caption:
          "Top-down view of the SolidWorks 3D-printed Mini Drone Prototype fitted with custom soldered control protoboard, tactile buttons, and quad rotors.",
        placeholderTitle: "Mini Drone Prototype — Top-Down View",
        placeholderSubtitle: "3D-printed quadcopter airframe and onboard control electronics.",
      },
      {
        id: "rmit-physical-controller",
        type: "image",
        src: "/media/rmit-drone/rmit-physical-controller.jpg",
        dropPath: "public/media/rmit-drone/rmit-physical-controller.jpg",
        alt: "Custom physical drone controller with 16x2 LCD displaying RB DRONE WELCOME, ESP32, joystick, and throttle potentiometer",
        caption:
          "Physical wireless controller built around an ESP32 microcontroller, 16×2 LCD readout (“RB DRONE WELCOME!”), analog joystick, throttle potentiometer, and status LEDs.",
        placeholderTitle: "Physical Controller — Hardware Rig",
        placeholderSubtitle: "ESP32 breadboard controller with LCD telemetry and joystick.",
      },
      {
        id: "rmit-wifi-ui",
        type: "image",
        src: "/media/rmit-drone/rmit-drone-wifi-controller.jpg",
        dropPath: "public/media/rmit-drone/rmit-drone-wifi-controller.jpg",
        alt: "Browser-based Wi-Fi Drone Controller interface with throttle slider, emergency stop, and joystick",
        caption:
          "Custom HTML/CSS/JS Wi-Fi web controller featuring throttle slider control, emergency stop, and dual-axis joystick interface.",
        placeholderTitle: "Wi-Fi Web Controller Interface",
        placeholderSubtitle: "Browser-based wireless throttle and joystick control panel.",
      },
      {
        id: "rmit-drone-quadcopter",
        type: "image",
        src: "/media/rmit-drone/rmit-drone-quadcopter.jpg",
        dropPath: "public/media/rmit-drone/rmit-drone-quadcopter.jpg",
        alt: "Assembled quadcopter prototype with flight controller and LiPo battery",
        caption:
          "Full-scale quadcopter prototype assembled on the lab bench with brushless motors, propellers, flight controller, and LiPo power pack.",
        placeholderTitle: "Quadcopter Prototype — Lab Bench",
        placeholderSubtitle: "Assembled quadcopter airframe and propulsion system.",
      },
    ],
    gallery: [
      {
        src: "/media/rmit-drone/rmit-mini-drone-prototype.jpg",
        caption:
          "3D-printed Mini Drone Prototype (RecordBreakers) with custom soldered protoboard, pushbuttons, and quad-rotor airframe.",
        type: "image",
        alt: "Top-down view of the 3D-printed Mini Drone Prototype",
      },
      {
        src: "/media/rmit-drone/rmit-physical-controller.jpg",
        caption:
          "Physical hardware controller featuring ESP32 wireless link, 16×2 LCD display (“RB DRONE WELCOME!”), joystick, and throttle potentiometer.",
        type: "image",
        alt: "Physical drone controller with LCD, ESP32, and analog joystick",
      },
      {
        src: "/media/rmit-drone/rmit-drone-wifi-controller.jpg",
        caption:
          "Browser-based Wi-Fi Drone Controller built in HTML, CSS, and JavaScript with live slider throttle, joystick, and emergency stop.",
        type: "image",
        alt: "Browser-based Wi-Fi Drone Controller interface",
      },
      {
        src: "/media/rmit-drone/rmit-drone-showcase-bench.jpg",
        caption:
          "RMIT Vietnam Showcase (RecordBreakers) exhibition booth with the 3D-printed drone and physical breadboard telemetry controller.",
        type: "image",
        alt: "RMIT Showcase exhibition bench",
      },
      {
        src: "/media/rmit-drone/rmit-drone-3d-airframe.jpg",
        caption:
          "Close-up of the SolidWorks 3D-printed quadcopter airframe fitted with custom stacked microcontroller and power distribution PCBs.",
        type: "image",
        alt: "Close-up of 3D-printed quadcopter airframe and stacked PCB",
      },
      {
        src: "/media/rmit-drone/rmit-drone-quadcopter.jpg",
        caption:
          "Quadcopter hardware test build prior to static thrust calibration and wireless flight-control verification.",
        type: "image",
        alt: "Assembled quadcopter prototype on test bench",
      },
    ],
  },
  {
    id: "hpt-metaverse-portal",
    index: "04",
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
        id: "hpt-system-architecture",
        type: "image",
        src: "/media/hpt-metaverse-blender.png",
        dropPath: "public/media/hpt-metaverse-blender.png",
        alt: "System architecture diagram of the 3D Metaverse client viewport, API/auth layer, and admin portal",
        caption:
          "System architecture overview connecting the browser-based Blender/ReactJS 3D viewport, real-time API & authentication layer, and hand-coded admin portal.",
        placeholderTitle: "3D Metaverse & Admin Portal — System Architecture",
        placeholderSubtitle:
          "System architecture overview — internal client assets omitted.",
      },
    ],
    documentationSummary: {
      eyebrow: "System Architecture",
      title: "Three-Tier Multi-User 3D & Portal Architecture",
      items: [
        {
          code: "01",
          title: "Client 3D Viewport & Spatial Scene",
          detail:
            "Modeled and decimated architectural Blender scenes with balanced polygon budgets for smooth multi-user browser navigation via light ReactJS integration.",
        },
        {
          code: "02",
          title: "API, Auth & Session Layer",
          detail:
            "Bridged client sessions, role-scoped permissions, and real-time room state messaging between concurrent 3D viewers and backend Java/TypeScript services.",
        },
        {
          code: "03",
          title: "Admin Portal & Asset Management",
          detail:
            "Structured an administrative dashboard to manage room assets, operator roles, and active moderation queues without interrupting live multi-user sessions.",
        },
        {
          code: "04",
          title: "Hand-Coded Chat & Frontend Runtime",
          detail:
            "Authored the live chat interface and administrative controls manually in HTML, CSS, basic TypeScript, and Java without AI coding assistance.",
        },
      ],
      ndaNote: "System architecture overview — internal client assets omitted.",
    },
  },
  {
    id: "autotech-abb-robot",
    index: "05",
    slug: "autotech-6dof-abb-robot-path-optimization",
    title: "6-DOF ABB Robot Path Optimization (Autotech Intern)",
    category: "Simulation & 3D",
    year: "2023",
    organization: "Autotech Machinery Jsc.",
    role: "Project Development Intern",
    timeline: "Mar 2023 – May 2023",
    location: "Bac Ninh, Vietnam",
    metricBadge: "+25% Cycle Efficiency",
    highlightNote: "Offline Programming · AUTOTECH Certified",
    brief:
      "Manual offline teaching for 6-DOF ABB deburring cells introduced wrist-orientation stalls, cycle overhead, and recurring TCP frame drift between simulation and shop-floor hardware. As first prototype tester on Autotech’s proprietary Robotmaster workflow, tuned collision-free trajectories and calibrated ABB RobotStudio and EPSON RC cells to verify a 25% cycle efficiency gain.",
    highlights: [
      "Verified +25% cycle efficiency on 6-DOF ABB deburring paths via offline-to-cell trajectory refinement.",
      "Standardized TCP, end-effector offset, and work-object calibration across ABB RobotStudio & EPSON RC.",
    ],
    summary:
      "End-to-end offline programming and trajectory optimization for 6-DOF ABB deburring cells—validating Autotech’s proprietary Robotmaster pipeline and calibrating TCP/coordinate transforms across ABB RobotStudio and EPSON RC for a verified 25% efficiency gain.",
    problem:
      "Baseline offline programming for 6-DOF ABB deburring paths produced jerky wrist transitions along contoured edges, unnecessary air-cut travel, and recurring TCP/work-object misalignment when deploying programs to physical cells.",
    action:
      "Served as first hands-on prototype tester for Autotech’s proprietary Robotmaster path-generation tool, iterating on approach vectors, wrist orientation smoothing, and offline-to-live TCP and base-frame calibration in ABB RobotStudio and EPSON RC.",
    impact:
      "Delivered a verified +25% cycle efficiency improvement on 6-DOF ABB deburring runs, shortened offline-to-cell commissioning loops, and earned the official AUTOTECH Certification.",
    deepDive: {
      challenge:
        "Complex part contours on 6-DOF ABB deburring prototypes caused abrupt joint reversals, near-singularity slowdowns, and coordinate drift whenever offline-generated programs were transferred from simulation to the physical cell.",
      approach:
        "Owned first-article validation of Autotech’s proprietary Robotmaster path-generation workflow, systematically profiling baseline cycle times against tuned tool orientations while auditing end-effector kinematics in ABB RobotStudio and EPSON RC.",
      solution:
        "Refined contour entry/exit paths, minimized redundant joint reconfigurations, and locked down repeatable TCP calibration, end-effector mounting offsets, and work-object coordinate alignment across ABB and EPSON cells.",
      measurableImpact:
        "Verified a 25% efficiency lift on 6-DOF ABB deburring cycles, validated Autotech’s internal Robotmaster pipeline for downstream engineering teams, and earned the official AUTOTECH Certification.",
    },
    tags: [
      "ABB RobotStudio",
      "Robotmaster",
      "EPSON RC",
      "6-DOF Path Planning",
      "Offline Programming",
      "TCP Calibration",
    ],
    schematicVariant: "abb-robot",
    impactToggle: {
      title: "6-DOF ABB Deburring Cycle & Offline Workflow",
      before: {
        tabLabel: "Before: Baseline Path Teaching",
        headline: "Wrist reversals, air-cut overhead & TCP frame drift",
        metric: "Baseline Cycle",
        summary:
          "Unoptimized offline waypoints and uncalibrated coordinate frames introduced joint slowdowns and repeated cell touch-ups before stable deburring runs.",
        bullets: [
          "Abrupt 6-DOF wrist orientation flips along contoured deburring edges",
          "Recurring TCP and work-object alignment drift in RobotStudio & EPSON RC",
          "Lengthy offline-to-cell trial iterations before prototype sign-off",
        ],
      },
      after: {
        tabLabel: "After: +25% Optimized Workflow",
        headline: "Smoothed Robotmaster paths & locked TCP calibration",
        metric: "+25% Cycle Efficiency",
        summary:
          "First-tester validation of Autotech’s proprietary Robotmaster workflow paired with disciplined TCP/base-frame calibration unlocked a verified 25% cycle lift.",
        bullets: [
          "Verified +25% efficiency gain on live 6-DOF ABB deburring cycles",
          "Repeatable TCP & end-effector calibration across ABB & EPSON RC cells",
          "Awarded official AUTOTECH Certification for prototype cell validation",
        ],
      },
    },
    media: [
      {
        id: "abb-team-cell",
        type: "image",
        src: "/media/autotech-2023/autotech-2023-team-cell.jpg",
        dropPath: "public/media/autotech-2023/autotech-2023-team-cell.jpg",
        alt: "Autotech Machinery project development team in front of the 6-DOF industrial robotic cell",
        caption:
          "Project development team on the Autotech Machinery factory floor in front of the 6-DOF industrial robotic deburring cell.",
        placeholderTitle: "Autotech 2023 — 6-DOF Robotic Cell & Team",
        placeholderSubtitle: "Factory floor integration at Autotech Machinery (Bac Ninh).",
      },
    ],
    documentationSummary: {
      eyebrow: "Offline Programming Workflow",
      title: "Cycle & Path Optimization Pipeline",
      items: [
        {
          code: "01",
          title: "CAD Contour & Path Generation",
          detail:
            "Imported target workpiece geometry into Autotech’s proprietary Robotmaster pipeline to generate continuous 6-DOF deburring contours and trim excess air-cut moves.",
        },
        {
          code: "02",
          title: "Kinematics & Singularity Tuning",
          detail:
            "Audited wrist orientation transitions, joint limits, and collision envelopes offline in ABB RobotStudio and EPSON RC prior to physical robot dry runs.",
        },
        {
          code: "03",
          title: "TCP & Work-Object Calibration",
          detail:
            "Verified Tool Center Point (TCP) offsets, end-effector mounting alignment, and base coordinate transforms so simulated paths mapped accurately onto live fixtures.",
        },
        {
          code: "04",
          title: "Live Prototype Cycle Benchmarking",
          detail:
            "Executed side-by-side prototype cell timing runs against baseline trajectories, confirming a 25% cycle efficiency gain and earning AUTOTECH Certification.",
        },
      ],
    },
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
