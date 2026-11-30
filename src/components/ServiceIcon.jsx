// Small looping SVG animations for each service card (native SVG/SMIL, no JS needed).
// Classes: .s = soft outline, .c = coral fill, .cs = coral stroke (see globals.css).

const NEURAL_NODES = [
  [14, 14, 0],
  [14, 50, 0.3],
  [60, 8, 0.6],
  [60, 32, 0.8],
  [60, 56, 1],
  [106, 32, 1.3],
];
const TYPE_LINES = [
  [12, 18, 80, 0],
  [12, 32, 96, 0.6],
  [12, 46, 54, 1.2],
];
const FLOW_PATH = "M32 32C52 6 68 58 88 32";
const PUBLISH_PATHS = ["M30 32C62 32 66 10 98 10", "M30 32H98", "M30 32C62 32 66 54 98 54"];
const GROW_BARS = [
  [16, 14],
  [40, 24],
  [64, 36],
  [88, 50],
];
const LAUNCH_PATH = "M6 56C30 54 44 44 58 36S88 14 114 8";

const ICONS = {
  ai: () => (
    <svg viewBox="0 0 120 64">
      <g className="s">
        <path d="M14 14L60 8M14 14L60 32M14 14L60 56M14 50L60 8M14 50L60 32M14 50L60 56M60 8L106 32M60 32L106 32M60 56L106 32" />
      </g>
      {NEURAL_NODES.map(([x, y, d]) => (
        <circle key={`${x}-${y}`} className="c" cx={x} cy={y} r="4">
          <animate attributeName="r" values="3;6;3" dur="1.6s" begin={`${d}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  ),

  flow: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="2" y="18" width="30" height="28" rx="6" />
      <rect className="s" x="88" y="18" width="30" height="28" rx="6" />
      <path className="s" d={FLOW_PATH} strokeDasharray="3 4" />
      <circle className="c" r="4">
        <animateMotion dur="1.8s" repeatCount="indefinite" path={FLOW_PATH} />
      </circle>
      <circle className="c" r="2.5" opacity=".6">
        <animateMotion dur="1.8s" begin=".6s" repeatCount="indefinite" path={FLOW_PATH} />
      </circle>
    </svg>
  ),

  gen: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="2" y="4" width="116" height="56" rx="10" />
      {TYPE_LINES.map(([x, y, w, d]) => (
        <rect key={y} className="c" x={x} y={y - 3} height="6" rx="3" width="0">
          <animate
            attributeName="width"
            values={`0;${w};${w};0`}
            keyTimes="0;.45;.9;1"
            dur="3.6s"
            begin={`${d}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <rect x="100" y="40" width="2" height="12" fill="currentColor">
        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
      </rect>
    </svg>
  ),

  launch: () => (
    <svg viewBox="0 0 120 64">
      <path className="s" d="M4 60H116M4 60V4" />
      <path className="cs" d={LAUNCH_PATH} strokeDasharray="130" strokeDashoffset="130">
        <animate attributeName="stroke-dashoffset" values="130;0;0" keyTimes="0;.6;1" dur="3s" repeatCount="indefinite" />
      </path>
      <circle className="c" r="4">
        <animateMotion
          dur="3s"
          keyPoints="0;1;1"
          keyTimes="0;.6;1"
          calcMode="linear"
          repeatCount="indefinite"
          path={LAUNCH_PATH}
        />
      </circle>
    </svg>
  ),

  spark: () => (
    <svg viewBox="0 0 120 64">
      <g transform="translate(60 32)">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} className="s" d="M0 -17V-28" transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <circle className="c" r="9">
          <animate attributeName="r" values="7;11;7" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle className="s" r="14" />
      </g>
    </svg>
  ),

  blocks: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="22" y="40" width="34" height="20" rx="4" />
      <rect className="s" x="60" y="40" width="34" height="20" rx="4" />
      <rect className="c" x="41" y="18" width="34" height="18" rx="4" opacity=".9">
        <animate attributeName="y" values="-20;18;18;-20" keyTimes="0;.3;.85;1" dur="3s" repeatCount="indefinite" />
      </rect>
    </svg>
  ),

  web: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="2" y="2" width="116" height="60" rx="8" />
      <path className="s" d="M2 14H118" />
      <circle cx="10" cy="8" r="2" fill="currentColor" opacity=".6" />
      <circle cx="17" cy="8" r="2" fill="currentColor" opacity=".6" />
      <rect className="c" x="10" y="22" height="8" rx="2" width="0">
        <animate attributeName="width" values="0;60;60" keyTimes="0;.4;1" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <rect className="s" x="10" y="36" width="44" height="18" rx="3" />
      <rect className="s" x="62" y="36" width="48" height="18" rx="3" />
    </svg>
  ),

  android: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="40" y="1" width="40" height="62" rx="7" />
      <path className="s" d="M54 6H66" />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}-${c}`} className="c" x={47 + c * 10} y={14 + r * 11} width="6" height="6" rx="1.5" opacity="0">
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;.2;.85;1"
              dur="3s"
              begin={`${((r * 3 + c) * 0.12).toFixed(2)}s`}
              repeatCount="indefinite"
            />
          </rect>
        )),
      )}
      <rect className="s" x="46" y="50" width="28" height="6" rx="3" />
    </svg>
  ),

  ios: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="40" y="1" width="40" height="62" rx="10" />
      <rect x="53" y="5" width="14" height="4" rx="2" fill="currentColor" opacity=".7" />
      <rect className="c" x="46" y="14" width="28" height="16" rx="5">
        <animate attributeName="y" values="64;14;14;64" keyTimes="0;.25;.8;1" dur="3.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.25;.8;1" dur="3.4s" repeatCount="indefinite" />
      </rect>
      <rect className="s" x="46" y="36" width="28" height="6" rx="3" />
      <rect className="s" x="46" y="46" width="18" height="6" rx="3" />
      <path className="s" d="M53 58H67" />
    </svg>
  ),

  stack: () => (
    <svg viewBox="0 0 120 64">
      {[44, 30, 16].map((y) => (
        <path key={y} className="s" d={`M60 ${y - 10}L96 ${y}L60 ${y + 10}L24 ${y}Z`} />
      ))}
      <path className="c" d="M60 34L96 44L60 54L24 44Z" opacity=".85">
        <animate
          attributeName="d"
          values="M60 34L96 44L60 54L24 44Z;M60 20L96 30L60 40L24 30Z;M60 6L96 16L60 26L24 16Z;M60 34L96 44L60 54L24 44Z"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  ),

  gears: () => (
    <svg viewBox="0 0 120 64">
      <g transform="translate(46 32)">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" />
          <circle className="s" r="20" strokeDasharray="6 5" strokeWidth="5" />
          <circle className="s" r="10" />
        </g>
      </g>
      <g transform="translate(80 22)">
        <g>
          <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="4s" repeatCount="indefinite" />
          <circle className="cs" r="12" strokeDasharray="4 4" strokeWidth="5" />
          <circle className="c" r="4" />
        </g>
      </g>
    </svg>
  ),

  // Growth chapter (AI Generative Studio)
  create: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="14" y="2" width="92" height="46" rx="6" />
      <path className="c" d="M54 15L70 25L54 35Z">
        <animate attributeName="opacity" values=".5;1;.5" dur="1.6s" repeatCount="indefinite" />
      </path>
      <path className="s" d="M14 58H106" />
      <rect className="c" x="14" y="56.5" height="3" rx="1.5" width="0">
        <animate attributeName="width" values="0;92;92" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite" />
      </rect>
      <circle className="c" cx="14" cy="58" r="3.5">
        <animate attributeName="cx" values="14;106;106" keyTimes="0;.85;1" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  ),

  publish: () => (
    <svg viewBox="0 0 120 64">
      <rect className="s" x="6" y="18" width="24" height="28" rx="5" />
      <path className="c" d="M15 26L23 32L15 38Z" />
      {PUBLISH_PATHS.map((d) => (
        <path key={d} className="s" d={d} strokeDasharray="2 4" />
      ))}
      {[10, 32, 54].map((y, i) => (
        <g key={y}>
          <circle className="s" cx="105" cy={y} r="7" />
          <circle className="c" cx="105" cy={y} r="2.5">
            <animate
              attributeName="r"
              values="2.5;2.5;4.5;2.5"
              keyTimes="0;.55;.7;1"
              dur="2.4s"
              begin={`${i * 0.8}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
      {PUBLISH_PATHS.map((d, i) => (
        <circle key={d} className="c" r="3" opacity="0">
          <animateMotion
            dur="2.4s"
            begin={`${i * 0.8}s`}
            keyPoints="0;1;1"
            keyTimes="0;.6;1"
            calcMode="linear"
            repeatCount="indefinite"
            path={d}
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0;0"
            keyTimes="0;.1;.55;.6;1"
            dur="2.4s"
            begin={`${i * 0.8}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  ),

  grow: () => (
    <svg viewBox="0 0 120 64">
      <path className="s" d="M4 60H116" />
      {GROW_BARS.map(([x, h], i) => (
        <rect key={x} className="s" x={x} y={58 - h} width="14" height={h} rx="2">
          <animate
            attributeName="height"
            values={`0;${h};${h};0`}
            keyTimes="0;.35;.9;1"
            dur="3.2s"
            begin={`${i * 0.15}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="y"
            values={`58;${58 - h};${58 - h};58`}
            keyTimes="0;.35;.9;1"
            dur="3.2s"
            begin={`${i * 0.15}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <path className="cs" d="M23 40L47 30L71 18L95 4" strokeDasharray="90" strokeDashoffset="90">
        <animate
          attributeName="stroke-dashoffset"
          values="90;0;0;90"
          keyTimes="0;.45;.9;1"
          dur="3.2s"
          repeatCount="indefinite"
        />
      </path>
      <circle className="c" cx="95" cy="4" r="3.5">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.4;.45;.9;1" dur="3.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  ),

  compass: () => (
    <svg viewBox="0 0 120 64">
      <g transform="translate(60 32)">
        <circle className="s" r="29" />
        <circle className="s" r="20" strokeDasharray="2 4" />
        <path className="s" d="M0 -29V-24M0 29V24M-29 0H-24M29 0H24" />
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-40;30;10;60;45;-40"
            dur="5s"
            repeatCount="indefinite"
          />
          <path className="c" d="M0 -18L5 0H-5Z" />
          <path d="M0 18L5 0H-5Z" fill="currentColor" opacity=".5" />
        </g>
        <circle r="3" stroke="currentColor" style={{ fill: "var(--bg)" }} />
      </g>
    </svg>
  ),
};

export default function ServiceIcon({ name }) {
  const Icon = ICONS[name];
  return (
    <div className="vis" aria-hidden="true">
      {Icon ? <Icon /> : null}
    </div>
  );
}
