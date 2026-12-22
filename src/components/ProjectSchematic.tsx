import type { SchematicVariant } from "@/data/portfolio";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

function FrameChrome({
  figureLabel,
  metaLabel,
  footerNote,
}: {
  figureLabel: string;
  metaLabel: string;
  footerNote: string;
}) {
  return (
    <g>
      {/* Subtle architectural outer hairline & corner registration ticks */}
      <rect
        x="16"
        y="16"
        width="608"
        height="368"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {/* Corner brackets */}
      <g stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2">
        <path d="M16 28V16H28" />
        <path d="M612 16H624V28" />
        <path d="M16 372V384H28" />
        <path d="M612 384H624V372" />
      </g>

      {/* Subtle top and bottom drafting ruler ticks */}
      <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <g key={`tick-${x}`}>
            <line x1={x} y1="16" x2={x} y2="21" />
            <line x1={x} y1="379" x2={x} y2="384" />
          </g>
        ))}
      </g>

      {/* Header bar */}
      <line
        x1="28"
        y1="48"
        x2="612"
        y2="48"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <text
        x="30"
        y="37"
        fill="currentColor"
        fillOpacity="0.88"
        fontSize="11"
        letterSpacing="1.8"
        fontFamily="Times New Roman, Times, serif"
      >
        {figureLabel}
      </text>
      <text
        x="610"
        y="37"
        textAnchor="end"
        fill="currentColor"
        fillOpacity="0.52"
        fontSize="10"
        letterSpacing="1.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        {metaLabel}
      </text>

      {/* Footer hairline & discreet editorial note */}
      <line
        x1="28"
        y1="354"
        x2="612"
        y2="354"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <text
        x="30"
        y="372"
        fill="currentColor"
        fillOpacity="0.54"
        fontSize="10.5"
        fontStyle="italic"
        letterSpacing="0.4"
        fontFamily="Times New Roman, Times, serif"
      >
        {footerNote}
      </text>
    </g>
  );
}

/**
 * Pure monochrome editorial architectural & system-pipeline vector diagrams
 * rendered for projects represented through system architecture or when live
 * media captures are omitted.
 */
export function ProjectSchematic({
  variant,
  className = "h-full w-full",
}: ProjectSchematicProps) {
  switch (variant) {
    case "ros2-gazebo": {
      const stages = [
        {
          x: 30,
          code: "01",
          line1: "URDF / Gazebo",
          line2: "World",
          tag1: "Deck Geometry",
          tag2: "Collision Bounds",
        },
        {
          x: 178,
          code: "02",
          line1: "ROS 2 Topic",
          line2: "Graph",
          tag1: "/tf · /odom",
          tag2: "/cmd_vel · /scan",
        },
        {
          x: 326,
          code: "03",
          line1: "Kinematics /",
          line2: "Control Loop",
          tag1: "Clearance IK",
          tag2: "SOP Paths",
        },
        {
          x: 474,
          code: "04",
          line1: "Telemetry /",
          line2: "Validation",
          tag1: "90% Fidelity",
          tag2: "Visual Guides",
        },
      ];

      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="ROS 2 and Gazebo simulation pipeline: URDF and Gazebo World to ROS 2 Topic Graph to Kinematics and Control Loop to Telemetry and Validation"
        >
          {/* Subtle micro grid dots in main diagram field */}
          <defs>
            <pattern
              id="ros2-grid-ticks"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                stroke="currentColor"
                strokeOpacity="0.05"
                strokeWidth="0.75"
              />
            </pattern>
            <marker
              id="ros2-arrow"
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M1 1.5L6.5 4L1 6.5"
                stroke="currentColor"
                strokeOpacity="0.82"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          <rect
            x="16"
            y="16"
            width="608"
            height="368"
            fill="url(#ros2-grid-ticks)"
          />

          <FrameChrome
            figureLabel="FIG. 01 — SIMULATION PIPELINE"
            metaLabel="ROS 2 · GAZEBO · 90% FIDELITY"
            footerNote="Digital twin simulation pipeline — repeatable SOP visual training environment."
          />

          {/* 4 Horizontal Pipeline Stage Cards */}
          {stages.map((stage, idx) => (
            <g key={stage.code}>
              <rect
                x={stage.x}
                y="74"
                width="136"
                height="156"
                fill="#0D0D0D"
                fillOpacity="0.94"
                stroke="currentColor"
                strokeOpacity={idx === 3 ? "0.62" : "0.34"}
                strokeWidth="1"
              />
              {/* Top stage header strip */}
              <line
                x1={stage.x}
                y1="98"
                x2={stage.x + 136}
                y2="98"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <text
                x={stage.x + 10}
                y="90"
                fill="currentColor"
                fillOpacity="0.55"
                fontSize="9.5"
                letterSpacing="1.5"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                STAGE {stage.code}
              </text>
              <circle
                cx={stage.x + 124}
                cy="86"
                r="2.2"
                fill="currentColor"
                fillOpacity={idx === 3 ? "0.95" : "0.45"}
              />

              {/* Unique minimal engineering glyph per stage */}
              {idx === 0 ? (
                <g
                  transform={`translate(${stage.x + 36}, 107)`}
                  stroke="currentColor"
                  strokeOpacity="0.72"
                  strokeWidth="1"
                >
                  <polygon
                    points="32,4 58,15 32,26 6,15"
                    fill="currentColor"
                    fillOpacity="0.06"
                  />
                  <path d="M6 15V29L32 40L58 29V15" strokeOpacity="0.5" />
                  <line x1="32" y1="26" x2="32" y2="40" strokeOpacity="0.5" />
                </g>
              ) : null}

              {idx === 1 ? (
                <g
                  transform={`translate(${stage.x + 26}, 107)`}
                  stroke="currentColor"
                  strokeOpacity="0.75"
                  strokeWidth="1"
                >
                  <circle cx="14" cy="22" r="5" fill="#0D0D0D" />
                  <circle cx="42" cy="10" r="5" fill="#0D0D0D" />
                  <circle cx="42" cy="34" r="5" fill="#0D0D0D" />
                  <circle cx="70" cy="22" r="5" fill="#0D0D0D" />
                  <line x1="19" y1="20" x2="37" y2="12" strokeOpacity="0.55" />
                  <line x1="19" y1="24" x2="37" y2="32" strokeOpacity="0.55" />
                  <line x1="47" y1="12" x2="65" y2="20" strokeOpacity="0.55" />
                  <line x1="47" y1="32" x2="65" y2="24" strokeOpacity="0.55" />
                </g>
              ) : null}

              {idx === 2 ? (
                <g
                  transform={`translate(${stage.x + 28}, 107)`}
                  stroke="currentColor"
                  strokeOpacity="0.78"
                  strokeWidth="1.1"
                >
                  <path
                    d="M8 34C22 34 26 12 42 12C56 12 60 28 74 22"
                    strokeDasharray="3.5 2.5"
                  />
                  <rect
                    x="32"
                    y="18"
                    width="18"
                    height="12"
                    fill="#0D0D0D"
                    strokeOpacity="0.85"
                  />
                  <circle cx="41" cy="24" r="2" fill="currentColor" />
                  <circle cx="74" cy="22" r="2.5" fill="currentColor" />
                </g>
              ) : null}

              {idx === 3 ? (
                <g
                  transform={`translate(${stage.x + 24}, 107)`}
                  stroke="currentColor"
                  strokeOpacity="0.78"
                  strokeWidth="1.1"
                >
                  <line
                    x1="6"
                    y1="36"
                    x2="82"
                    y2="36"
                    strokeOpacity="0.35"
                  />
                  <path d="M8 31L22 25L34 28L50 14L64 17L78 9" />
                  <circle cx="50" cy="14" r="2" fill="currentColor" />
                  <circle cx="78" cy="9" r="2.2" fill="currentColor" />
                </g>
              ) : null}

              {/* Stage Title */}
              <text
                x={stage.x + 68}
                y="167"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.95"
                fontSize="12.5"
                fontFamily="Times New Roman, Times, serif"
              >
                {stage.line1}
              </text>
              <text
                x={stage.x + 68}
                y="183"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.95"
                fontSize="12.5"
                fontFamily="Times New Roman, Times, serif"
              >
                {stage.line2}
              </text>

              {/* Micro technical sub-labels */}
              <line
                x1={stage.x + 14}
                y1="194"
                x2={stage.x + 122}
                y2="194"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
              <text
                x={stage.x + 68}
                y="208"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.58"
                fontSize="9.2"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {stage.tag1}
              </text>
              <text
                x={stage.x + 68}
                y="221"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.46"
                fontSize="9.2"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {stage.tag2}
              </text>

              {/* Forward hairline connector arrow to next stage */}
              {idx < stages.length - 1 ? (
                <line
                  x1={stage.x + 136}
                  y1="152"
                  x2={stages[idx + 1].x - 2}
                  y2="152"
                  stroke="currentColor"
                  strokeOpacity="0.72"
                  strokeWidth="1.2"
                  markerEnd="url(#ros2-arrow)"
                />
              ) : null}
            </g>
          ))}

          {/* Closed-Loop Warehouse Deck & Feedback Band */}
          <g>
            {/* Closed-loop return path from Stage 04 back to Stage 01 */}
            <path
              d="M542 230V256H98V233"
              stroke="currentColor"
              strokeOpacity="0.42"
              strokeWidth="1"
              strokeDasharray="4 3"
              markerEnd="url(#ros2-arrow)"
            />
            <rect
              x="212"
              y="246"
              width="216"
              height="18"
              fill="#0A0A0A"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <text
              x="320"
              y="258"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.68"
              fontSize="8.8"
              letterSpacing="1.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              CLOSED-LOOP CLEARANCE FEEDBACK
            </text>

            {/* Minimal Warehouse Deck Footprint Schematic Strip */}
            <rect
              x="30"
              y="278"
              width="580"
              height="62"
              fill="#0D0D0D"
              fillOpacity="0.85"
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeWidth="1"
            />
            {/* Deck lanes */}
            <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
              <line x1="48" y1="298" x2="592" y2="298" />
              <line x1="48" y1="320" x2="592" y2="320" />
              {[120, 200, 280, 360, 440, 520].map((lx) => (
                <line key={`lane-${lx}`} x1={lx} y1="286" x2={lx} y2="332" />
              ))}
            </g>
            {/* Simulated bot trajectory & clearance envelope */}
            <path
              d="M78 320H216L252 298H428"
              stroke="currentColor"
              strokeOpacity="0.82"
              strokeWidth="1.4"
              strokeDasharray="5 3"
            />
            {/* Bot 1 */}
            <rect
              x="170"
              y="311"
              width="26"
              height="18"
              fill="#0A0A0A"
              stroke="currentColor"
              strokeOpacity="0.9"
              strokeWidth="1.2"
            />
            <circle cx="183" cy="320" r="2" fill="currentColor" />
            {/* Lidar clearance sweep */}
            <path
              d="M196 320L234 307V333Z"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
            {/* Bot 2 */}
            <rect
              x="416"
              y="289"
              width="26"
              height="18"
              fill="#0A0A0A"
              stroke="currentColor"
              strokeOpacity="0.9"
              strokeWidth="1.2"
            />
            <circle cx="429" cy="298" r="2" fill="currentColor" />

            <text
              x="466"
              y="305"
              fill="currentColor"
              fillOpacity="0.72"
              fontSize="9.5"
              letterSpacing="1"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              DECK SIM · CAS CLEARANCE
            </text>
            <text
              x="466"
              y="321"
              fill="currentColor"
              fillOpacity="0.45"
              fontSize="9"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              BOT-01 / BOT-02 REPLAY
            </text>
          </g>
        </svg>
      );
    }

    case "metaverse-3d":
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="System architecture diagram: Client 3D Viewport and Spatial Scene connected bidirectionally to API and Auth Layer and Admin Portal and Asset Management"
        >
          <defs>
            <pattern
              id="meta-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                stroke="currentColor"
                strokeOpacity="0.05"
                strokeWidth="0.75"
              />
            </pattern>
            <marker
              id="meta-arrow"
              viewBox="0 0 8 8"
              refX="6.5"
              refY="4"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M1 1.5L6.5 4L1 6.5"
                stroke="currentColor"
                strokeOpacity="0.82"
                strokeWidth="1.2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          <rect
            x="16"
            y="16"
            width="608"
            height="368"
            fill="url(#meta-grid)"
          />

          <FrameChrome
            figureLabel="FIG. 04 — SYSTEM ARCHITECTURE"
            metaLabel="MULTI-USER 3D · ADMIN PORTAL"
            footerNote="System architecture overview — internal client assets omitted."
          />

          {/* LAYER 01: Client 3D Viewport / Spatial Scene */}
          <g>
            <rect
              x="30"
              y="74"
              width="174"
              height="214"
              fill="#0D0D0D"
              fillOpacity="0.95"
              stroke="currentColor"
              strokeOpacity="0.46"
              strokeWidth="1"
            />
            <line
              x1="30"
              y1="100"
              x2="204"
              y2="100"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <text
              x="42"
              y="91"
              fill="currentColor"
              fillOpacity="0.6"
              fontSize="9.5"
              letterSpacing="1.4"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              01 · CLIENT LAYER
            </text>
            <circle cx="192" cy="87" r="2.2" fill="currentColor" fillOpacity="0.75" />

            {/* Wireframe 3D Spatial Volume + XYZ Triad */}
            <g transform="translate(52, 110)">
              <polygon
                points="62,6 106,22 62,38 18,22"
                fill="currentColor"
                fillOpacity="0.07"
                stroke="currentColor"
                strokeOpacity="0.78"
                strokeWidth="1.1"
              />
              <polygon
                points="18,22 62,38 62,76 18,60"
                fill="#111111"
                stroke="currentColor"
                strokeOpacity="0.52"
                strokeWidth="1"
              />
              <polygon
                points="62,38 106,22 106,60 62,76"
                fill="#0A0A0A"
                stroke="currentColor"
                strokeOpacity="0.72"
                strokeWidth="1"
              />
              {/* Internal spatial horizon hairline */}
              <line
                x1="18"
                y1="41"
                x2="62"
                y2="57"
                stroke="currentColor"
                strokeOpacity="0.24"
                strokeDasharray="3 2"
              />
              <line
                x1="62"
                y1="57"
                x2="106"
                y2="41"
                stroke="currentColor"
                strokeOpacity="0.24"
                strokeDasharray="3 2"
              />
              {/* Mini XYZ axis */}
              <line x1="0" y1="74" x2="18" y2="74" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
              <line x1="0" y1="74" x2="0" y2="56" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" />
              <line x1="0" y1="74" x2="11" y2="64" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
            </g>

            <text
              x="117"
              y="211"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.96"
              fontSize="13"
              fontFamily="Times New Roman, Times, serif"
            >
              Client 3D Viewport
            </text>
            <text
              x="117"
              y="227"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.65"
              fontSize="11"
              fontStyle="italic"
              fontFamily="Times New Roman, Times, serif"
            >
              Spatial Scene
            </text>

            <line
              x1="44"
              y1="239"
              x2="190"
              y2="239"
              stroke="currentColor"
              strokeOpacity="0.16"
            />
            <text
              x="117"
              y="255"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.58"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Blender Optimized Mesh
            </text>
            <text
              x="117"
              y="271"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.46"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              ReactJS · Live Chat UI
            </text>
          </g>

          {/* LAYER 02: API & Auth Layer */}
          <g>
            <rect
              x="236"
              y="74"
              width="168"
              height="214"
              fill="#0D0D0D"
              fillOpacity="0.95"
              stroke="currentColor"
              strokeOpacity="0.64"
              strokeWidth="1.15"
            />
            <line
              x1="236"
              y1="100"
              x2="404"
              y2="100"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <text
              x="248"
              y="91"
              fill="currentColor"
              fillOpacity="0.72"
              fontSize="9.5"
              letterSpacing="1.4"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              02 · CORE GATEWAY
            </text>
            <circle cx="392" cy="87" r="2.4" fill="currentColor" fillOpacity="0.95" />

            {/* Stacked Service Wireframe Strips */}
            <g transform="translate(252, 114)">
              <rect
                x="0"
                y="0"
                width="136"
                height="20"
                fill="#121212"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="68"
                y="13"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.82"
                fontSize="8.8"
                letterSpacing="1"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                AUTH &amp; ROLE ACL
              </text>

              <rect
                x="0"
                y="27"
                width="136"
                height="20"
                fill="#121212"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="68"
                y="40"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.82"
                fontSize="8.8"
                letterSpacing="1"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                SESSION &amp; WS CHAT
              </text>

              <rect
                x="0"
                y="54"
                width="136"
                height="20"
                fill="#121212"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="68"
                y="67"
                textAnchor="middle"
                fill="currentColor"
                fillOpacity="0.82"
                fontSize="8.8"
                letterSpacing="1"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                MULTI-USER SYNC
              </text>
            </g>

            <text
              x="320"
              y="211"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.96"
              fontSize="13"
              fontFamily="Times New Roman, Times, serif"
            >
              API &amp; Auth Layer
            </text>
            <text
              x="320"
              y="227"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.65"
              fontSize="11"
              fontStyle="italic"
              fontFamily="Times New Roman, Times, serif"
            >
              Session Routing
            </text>

            <line
              x1="250"
              y1="239"
              x2="390"
              y2="239"
              stroke="currentColor"
              strokeOpacity="0.16"
            />
            <text
              x="320"
              y="255"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.58"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Java · TypeScript
            </text>
            <text
              x="320"
              y="271"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.46"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Live Server Endpoints
            </text>
          </g>

          {/* LAYER 03: Admin Portal / Asset Management */}
          <g>
            <rect
              x="436"
              y="74"
              width="174"
              height="214"
              fill="#0D0D0D"
              fillOpacity="0.95"
              stroke="currentColor"
              strokeOpacity="0.46"
              strokeWidth="1"
            />
            <line
              x1="436"
              y1="100"
              x2="610"
              y2="100"
              stroke="currentColor"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <text
              x="448"
              y="91"
              fill="currentColor"
              fillOpacity="0.6"
              fontSize="9.5"
              letterSpacing="1.4"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              03 · CONTROL PLANE
            </text>
            <circle cx="598" cy="87" r="2.2" fill="currentColor" fillOpacity="0.75" />

            {/* Minimal Admin Portal Wireframe Schematic */}
            <g transform="translate(456, 114)">
              <rect
                x="0"
                y="0"
                width="134"
                height="74"
                fill="#111111"
                stroke="currentColor"
                strokeOpacity="0.42"
                strokeWidth="1"
              />
              {/* Sidebar & Topbar inside wireframe */}
              <line x1="0" y1="14" x2="134" y2="14" stroke="currentColor" strokeOpacity="0.28" />
              <line x1="34" y1="14" x2="34" y2="74" stroke="currentColor" strokeOpacity="0.28" />
              {/* Mini header dots */}
              <circle cx="8" cy="7" r="1.5" fill="currentColor" fillOpacity="0.6" />
              <circle cx="15" cy="7" r="1.5" fill="currentColor" fillOpacity="0.35" />
              {/* Sidebar list ticks */}
              <rect x="6" y="22" width="22" height="4" fill="currentColor" fillOpacity="0.38" />
              <rect x="6" y="32" width="18" height="4" fill="currentColor" fillOpacity="0.18" />
              <rect x="6" y="42" width="20" height="4" fill="currentColor" fillOpacity="0.18" />
              {/* Main dashboard table rows */}
              <rect x="44" y="22" width="80" height="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.8" />
              <rect x="44" y="38" width="80" height="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" />
              <rect x="44" y="54" width="60" height="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.8" />
            </g>

            <text
              x="523"
              y="211"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.96"
              fontSize="13"
              fontFamily="Times New Roman, Times, serif"
            >
              Admin Portal
            </text>
            <text
              x="523"
              y="227"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.65"
              fontSize="11"
              fontStyle="italic"
              fontFamily="Times New Roman, Times, serif"
            >
              Asset Management
            </text>

            <line
              x1="450"
              y1="239"
              x2="596"
              y2="239"
              stroke="currentColor"
              strokeOpacity="0.16"
            />
            <text
              x="523"
              y="255"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.58"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Scene &amp; Moderation UI
            </text>
            <text
              x="523"
              y="271"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.46"
              fontSize="9.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              Hand-Coded HTML/CSS/TS
            </text>
          </g>

          {/* Bidirectional Hairline Connectors (↔) */}
          <g>
            <line
              x1="206"
              y1="176"
              x2="234"
              y2="176"
              stroke="currentColor"
              strokeOpacity="0.8"
              strokeWidth="1.2"
              markerStart="url(#meta-arrow)"
              markerEnd="url(#meta-arrow)"
            />
            <text
              x="220"
              y="165"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.52"
              fontSize="8"
              letterSpacing="0.8"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              WS
            </text>

            <line
              x1="406"
              y1="176"
              x2="434"
              y2="176"
              stroke="currentColor"
              strokeOpacity="0.8"
              strokeWidth="1.2"
              markerStart="url(#meta-arrow)"
              markerEnd="url(#meta-arrow)"
            />
            <text
              x="420"
              y="165"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.52"
              fontSize="8"
              letterSpacing="0.8"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              API
            </text>
          </g>

          {/* Lower Event / Broadcast Bus Connecting All 3 Tiers */}
          <g>
            <line
              x1="117"
              y1="288"
              x2="117"
              y2="322"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeDasharray="3 3"
            />
            <line
              x1="320"
              y1="288"
              x2="320"
              y2="322"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeDasharray="3 3"
            />
            <line
              x1="523"
              y1="288"
              x2="523"
              y2="322"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeDasharray="3 3"
            />
            <line
              x1="117"
              y1="322"
              x2="523"
              y2="322"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <circle cx="117" cy="322" r="2.5" fill="currentColor" fillOpacity="0.7" />
            <circle cx="320" cy="322" r="2.5" fill="currentColor" fillOpacity="0.9" />
            <circle cx="523" cy="322" r="2.5" fill="currentColor" fillOpacity="0.7" />

            <rect
              x="194"
              y="312"
              width="252"
              height="20"
              fill="#0A0A0A"
              stroke="currentColor"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <text
              x="320"
              y="325"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.65"
              fontSize="8.8"
              letterSpacing="1.2"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              REAL-TIME STATE &amp; ASSET SYNC BUS
            </text>
          </g>
        </svg>
      );

    case "cad-machinery":
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <FrameChrome
            figureLabel="FIG. 02 — SOLIDWORKS 3D ASSEMBLY"
            metaLabel="SMC · MISUMI · DFM / BOM"
            footerNote="Structural machine base, linear gantry & actuator integration."
          />
          <rect
            x="110"
            y="246"
            width="420"
            height="34"
            fill="#111111"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect x="134" y="280" width="24" height="32" stroke="currentColor" strokeOpacity="0.55" />
          <rect x="482" y="280" width="24" height="32" stroke="currentColor" strokeOpacity="0.55" />
          <rect
            x="154"
            y="108"
            width="30"
            height="138"
            fill="#111111"
            stroke="currentColor"
            strokeOpacity="0.8"
            strokeWidth="1.25"
          />
          <rect
            x="456"
            y="108"
            width="30"
            height="138"
            fill="#111111"
            stroke="currentColor"
            strokeOpacity="0.8"
            strokeWidth="1.25"
          />
          <rect
            x="144"
            y="124"
            width="352"
            height="24"
            fill="#0A0A0A"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <rect
            x="280"
            y="114"
            width="80"
            height="50"
            fill="#111111"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="320" y1="164" x2="320" y2="218" stroke="currentColor" strokeWidth="3" />
          <rect
            x="294"
            y="218"
            width="52"
            height="12"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
          />
          <g stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 3">
            <line x1="110" y1="326" x2="530" y2="326" />
            <line x1="88" y1="108" x2="88" y2="280" />
          </g>
        </svg>
      );

    case "drone-rig":
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <FrameChrome
            figureLabel="FIG. 03 — 3D-PRINTED DRONE & THRUST BENCH"
            metaLabel="SOLIDWORKS · LOAD-CELL · WI-FI"
            footerNote="Airframe structural geometry, static thrust curve & wireless controller."
          />
          <g stroke="currentColor" strokeWidth="1.35">
            <line x1="150" y1="126" x2="296" y2="254" strokeOpacity="0.7" />
            <line x1="296" y1="126" x2="150" y2="254" strokeOpacity="0.7" />
            <circle cx="150" cy="126" r="34" strokeDasharray="5 3" strokeOpacity="0.55" />
            <circle cx="296" cy="126" r="34" strokeDasharray="5 3" strokeOpacity="0.55" />
            <circle cx="150" cy="254" r="34" strokeDasharray="5 3" strokeOpacity="0.55" />
            <circle cx="296" cy="254" r="34" strokeDasharray="5 3" strokeOpacity="0.55" />
            <rect
              x="194"
              y="164"
              width="58"
              height="52"
              fill="#111111"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </g>
          <rect
            x="384"
            y="100"
            width="206"
            height="194"
            fill="#111111"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.2"
          />
          <text
            x="404"
            y="128"
            fill="currentColor"
            fillOpacity="0.82"
            fontSize="11"
            letterSpacing="1.4"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            LOAD-CELL THRUST
          </text>
          <path
            d="M406 248C438 242 464 202 498 178C524 160 548 152 570 148"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line x1="404" y1="256" x2="570" y2="256" stroke="currentColor" strokeOpacity="0.35" />
          <text
            x="404"
            y="278"
            fill="currentColor"
            fillOpacity="0.55"
            fontSize="10"
            letterSpacing="1.2"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            WI-FI WEB CONTROLLER
          </text>
        </svg>
      );

    case "abb-robot":
      return (
        <svg
          viewBox="0 0 640 400"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <FrameChrome
            figureLabel="FIG. 05 — 6-DOF ABB ROBOTMASTER"
            metaLabel="ROBOTSTUDIO · EPSON RC · +25%"
            footerNote="Offline trajectory optimization & TCP/work-object calibration."
          />
          <rect
            x="96"
            y="274"
            width="90"
            height="38"
            fill="#111111"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
          <line x1="141" y1="274" x2="226" y2="178" stroke="currentColor" strokeWidth="9" strokeLinecap="square" />
          <line x1="226" y1="178" x2="368" y2="148" stroke="currentColor" strokeOpacity="0.78" strokeWidth="6.5" strokeLinecap="square" />
          <line x1="368" y1="148" x2="432" y2="206" stroke="currentColor" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="square" />
          <circle cx="141" cy="274" r="12" fill="#0A0A0A" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="226" cy="178" r="10.5" fill="#0A0A0A" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="368" cy="148" r="9" fill="#0A0A0A" stroke="currentColor" strokeWidth="2.2" />
          <path
            d="M432 206C468 184 514 190 546 232C564 256 540 288 492 284C450 280 426 254 432 206Z"
            stroke="currentColor"
            strokeOpacity="0.78"
            strokeWidth="1.8"
            strokeDasharray="6 4"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <circle cx="432" cy="206" r="5" fill="currentColor" />
        </svg>
      );
  }
}
