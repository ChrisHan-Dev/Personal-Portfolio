import type { SchematicVariant } from "@/data/portfolio";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

/**
 * Pure monochrome technical drafting plates rendered when real screenshots or
 * MP4 demos have not yet been placed in `public/media/`.
 */
export function ProjectSchematic({
  variant,
  className = "h-full w-full",
}: ProjectSchematicProps) {
  switch (variant) {
    case "ros2-gazebo":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Isometric warehouse deck grid */}
          <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            <path
              d="M40 165L200 85L360 165L200 210Z"
              fill="currentColor"
              fillOpacity="0.03"
            />
            <path d="M80 145L240 195" />
            <path d="M120 125L280 175" />
            <path d="M160 105L320 155" />
            <path d="M120 185L280 105" />
            <path d="M160 198L320 125" />
            <path d="M80 172L240 95" />
          </g>
          {/* Autonomous trajectory */}
          <path
            d="M115 152L175 122L232 142L292 112"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.75"
            strokeDasharray="5 4"
          />
          {/* Robot node 1 */}
          <rect
            x="160"
            y="108"
            width="30"
            height="20"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="175" cy="118" r="2.5" fill="currentColor" />
          {/* Robot node 2 */}
          <rect
            x="275"
            y="98"
            width="30"
            height="20"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="290" cy="108" r="2.5" fill="currentColor" />
          {/* Lidar sweep */}
          <path
            d="M190 118L244 96L244 140Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <text
            x="20"
            y="26"
            fill="currentColor"
            fillOpacity="0.85"
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 01 — ROS 2 / GAZEBO SIM (90% ACCURACY)
          </text>
          <text
            x="20"
            y="42"
            fill="currentColor"
            fillOpacity="0.45"
            fontSize="8.5"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            WAREHOUSE REPLICA · SOP ONBOARDING RECORDING
          </text>
        </svg>
      );

    case "cloud-gui":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Architectural wireframe window */}
          <rect
            x="28"
            y="28"
            width="344"
            height="164"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <line
            x1="28"
            y1="52"
            x2="372"
            y2="52"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <rect x="42" y="37" width="6" height="6" stroke="currentColor" strokeOpacity="0.5" />
          <rect x="54" y="37" width="6" height="6" stroke="currentColor" strokeOpacity="0.5" />
          <rect x="66" y="37" width="6" height="6" fill="currentColor" fillOpacity="0.8" />
          <text
            x="84"
            y="43"
            fill="currentColor"
            fillOpacity="0.65"
            fontSize="8.5"
            letterSpacing="1.2"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 02 — CLOUD GUI OPERATOR WORKFLOW SUITE
          </text>
          {/* Queue column */}
          <rect
            x="42"
            y="64"
            width="108"
            height="114"
            stroke="currentColor"
            strokeOpacity="0.25"
          />
          <rect x="52" y="76" width="88" height="12" fill="currentColor" fillOpacity="0.16" />
          <rect x="52" y="96" width="76" height="9" fill="currentColor" fillOpacity="0.08" />
          <rect x="52" y="113" width="82" height="9" fill="currentColor" fillOpacity="0.08" />
          <rect x="52" y="130" width="68" height="9" fill="currentColor" fillOpacity="0.16" />
          <rect x="52" y="147" width="84" height="9" fill="currentColor" fillOpacity="0.08" />
          {/* Action panel */}
          <rect
            x="162"
            y="64"
            width="196"
            height="58"
            stroke="currentColor"
            strokeOpacity="0.45"
          />
          <text
            x="174"
            y="82"
            fill="currentColor"
            fillOpacity="0.8"
            fontSize="8.5"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            QUICK-RESOLVE UTILITY
          </text>
          <rect
            x="174"
            y="92"
            width="76"
            height="18"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeOpacity="0.6"
          />
          <rect
            x="258"
            y="92"
            width="88"
            height="18"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          {/* Handling time delta */}
          <rect
            x="162"
            y="132"
            width="196"
            height="46"
            stroke="currentColor"
            strokeOpacity="0.25"
          />
          <path
            d="M178 164L214 158L250 151L290 146L342 141"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text
            x="174"
            y="148"
            fill="currentColor"
            fillOpacity="0.55"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            HANDLING TIME REDUCTION
          </text>
        </svg>
      );

    case "cad-machinery":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Machine base structural frame */}
          <rect
            x="64"
            y="142"
            width="272"
            height="24"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="80" y="166" width="16" height="22" stroke="currentColor" strokeOpacity="0.55" />
          <rect x="304" y="166" width="16" height="22" stroke="currentColor" strokeOpacity="0.55" />
          {/* Gantry columns */}
          <rect
            x="92"
            y="54"
            width="20"
            height="88"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.8"
            strokeWidth="1.25"
          />
          <rect
            x="288"
            y="54"
            width="20"
            height="88"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.8"
            strokeWidth="1.25"
          />
          {/* Linear actuator crossbeam */}
          <rect
            x="86"
            y="64"
            width="228"
            height="16"
            fill="var(--bg-canvas)"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <rect
            x="174"
            y="58"
            width="52"
            height="34"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Pneumatic cylinder */}
          <line x1="200" y1="92" x2="200" y2="128" stroke="currentColor" strokeWidth="2.5" />
          <rect
            x="184"
            y="128"
            width="32"
            height="8"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
          />
          {/* Engineering dimension hairlines */}
          <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3">
            <line x1="64" y1="196" x2="336" y2="196" />
            <line x1="50" y1="54" x2="50" y2="166" />
          </g>
          <text
            x="146"
            y="209"
            fill="currentColor"
            fillOpacity="0.6"
            fontSize="8.5"
            letterSpacing="1.2"
            fontFamily="Times New Roman, Times, serif"
          >
            MACHINE BASE · DFM / BOM
          </text>
          <text
            x="20"
            y="26"
            fill="currentColor"
            fillOpacity="0.85"
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 03 — SOLIDWORKS 3D ASSEMBLY (SMC / MISUMI)
          </text>
        </svg>
      );

    case "drone-rig":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Quadcopter drafting projection */}
          <g stroke="currentColor" strokeWidth="1.25">
            <line x1="108" y1="74" x2="202" y2="150" strokeOpacity="0.7" />
            <line x1="202" y1="74" x2="108" y2="150" strokeOpacity="0.7" />
            <circle cx="108" cy="74" r="22" strokeDasharray="4 3" strokeOpacity="0.55" />
            <circle cx="202" cy="74" r="22" strokeDasharray="4 3" strokeOpacity="0.55" />
            <circle cx="108" cy="150" r="22" strokeDasharray="4 3" strokeOpacity="0.55" />
            <circle cx="202" cy="150" r="22" strokeDasharray="4 3" strokeOpacity="0.55" />
            <rect
              x="137"
              y="96"
              width="36"
              height="32"
              fill="var(--bg-surface)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </g>
          {/* Load-cell thrust curve panel */}
          <rect
            x="252"
            y="52"
            width="124"
            height="124"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <text
            x="264"
            y="72"
            fill="currentColor"
            fillOpacity="0.8"
            fontSize="8.5"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            LOAD-CELL RIG
          </text>
          <path
            d="M266 146C286 142 302 118 322 104C338 93 352 90 364 88"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <line x1="264" y1="150" x2="364" y2="150" stroke="currentColor" strokeOpacity="0.35" />
          <text
            x="264"
            y="166"
            fill="currentColor"
            fillOpacity="0.55"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            WI-FI WEB CONTROLLER
          </text>
          <text
            x="20"
            y="26"
            fill="currentColor"
            fillOpacity="0.85"
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 04 — 3D-PRINTED DRONE &amp; THRUST BENCH
          </text>
        </svg>
      );

    case "metaverse-3d":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Isometric 3D wireframe volume */}
          <polygon
            points="140,66 210,48 258,84 188,102"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeOpacity="0.75"
            strokeWidth="1.25"
          />
          <polygon
            points="140,66 188,102 188,166 140,130"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />
          <polygon
            points="188,102 258,84 258,148 188,166"
            fill="var(--bg-canvas)"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          {/* Monochrome XYZ coordinate triad */}
          <line x1="56" y1="176" x2="96" y2="176" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="56" y1="176" x2="56" y2="136" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="56" y1="176" x2="82" y2="154" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
          {/* Multi-user admin panel */}
          <rect
            x="282"
            y="54"
            width="96"
            height="114"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <text
            x="292"
            y="74"
            fill="currentColor"
            fillOpacity="0.8"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            LIVE SERVER
          </text>
          <rect x="292" y="86" width="76" height="11" fill="currentColor" fillOpacity="0.1" />
          <rect x="292" y="105" width="60" height="11" fill="currentColor" fillOpacity="0.2" />
          <rect x="292" y="124" width="70" height="11" fill="currentColor" fillOpacity="0.1" />
          <text
            x="20"
            y="26"
            fill="currentColor"
            fillOpacity="0.85"
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 05 — BLENDER 3D SCENE &amp; ADMIN PORTAL
          </text>
        </svg>
      );

    case "abb-robot":
      return (
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Robot pedestal & 6-DOF kinematic arm */}
          <rect
            x="66"
            y="164"
            width="58"
            height="24"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />
          <line x1="95" y1="164" x2="148" y2="104" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          <line x1="148" y1="104" x2="236" y2="86" stroke="currentColor" strokeOpacity="0.75" strokeWidth="4.5" strokeLinecap="square" />
          <line x1="236" y1="86" x2="276" y2="122" stroke="currentColor" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="square" />
          {/* Kinematic joints */}
          <circle cx="95" cy="164" r="8" fill="var(--bg-canvas)" stroke="currentColor" strokeWidth="2" />
          <circle cx="148" cy="104" r="7" fill="var(--bg-canvas)" stroke="currentColor" strokeWidth="2" />
          <circle cx="236" cy="86" r="6" fill="var(--bg-canvas)" stroke="currentColor" strokeWidth="2" />
          {/* Deburring contour */}
          <path
            d="M276 122C298 108 326 112 346 138C358 154 342 174 312 172C286 170 272 152 276 122Z"
            stroke="currentColor"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <circle cx="276" cy="122" r="3.5" fill="currentColor" />
          <text
            x="20"
            y="26"
            fill="currentColor"
            fillOpacity="0.85"
            fontSize="9.5"
            letterSpacing="1.4"
            fontFamily="Times New Roman, Times, serif"
          >
            FIG. 06 — 6-DOF ABB ROBOTMASTER (+25% EFFICIENCY)
          </text>
          <text
            x="20"
            y="42"
            fill="currentColor"
            fillOpacity="0.45"
            fontSize="8.5"
            letterSpacing="1"
            fontFamily="Times New Roman, Times, serif"
          >
            TCP CALIBRATION · ROBOTSTUDIO &amp; EPSON RC
          </text>
        </svg>
      );
  }
}
