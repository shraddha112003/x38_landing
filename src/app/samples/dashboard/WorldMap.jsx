// Dotted world map with live order pings (pure SVG, rendered on the server).

// Rough continent outlines as [longitude, latitude] polygons — enough for a stylised dot map.
const LAND = [
  // North America
  [[-168, 65], [-140, 70], [-95, 72], [-80, 62], [-60, 55], [-55, 47], [-70, 42], [-80, 30], [-82, 25], [-97, 26], [-97, 18], [-88, 15], [-83, 9], [-78, 8], [-90, 14], [-105, 20], [-112, 30], [-118, 33], [-124, 40], [-125, 48], [-135, 58], [-150, 60], [-165, 62]],
  // Greenland
  [[-55, 60], [-45, 60], [-20, 70], [-20, 80], [-60, 82], [-70, 77]],
  // South America
  [[-80, 10], [-62, 11], [-50, 0], [-35, -6], [-40, -22], [-48, -27], [-58, -38], [-65, -55], [-73, -50], [-72, -30], [-70, -18], [-81, -5]],
  // Europe
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [5, 58], [10, 63], [20, 70], [30, 70], [40, 66], [45, 55], [40, 45], [28, 41], [26, 36], [15, 38], [12, 44], [3, 42]],
  // UK & Ireland
  [[-10, 51], [-6, 50], [2, 51], [0, 58], [-5, 59], [-10, 55]],
  // Africa
  [[-17, 21], [-16, 13], [-8, 4], [5, 4], [9, 3], [10, -5], [13, -12], [12, -18], [18, -34], [26, -34], [33, -26], [40, -15], [40, -5], [51, 11], [43, 12], [35, 25], [32, 31], [20, 32], [10, 37], [-5, 36], [-10, 30]],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  // Asia
  [[30, 70], [60, 75], [100, 78], [140, 72], [170, 68], [180, 65], [160, 58], [142, 50], [135, 43], [128, 35], [122, 30], [120, 22], [108, 20], [105, 10], [100, 5], [98, 15], [92, 22], [80, 8], [77, 8], [72, 20], [66, 25], [57, 25], [50, 30], [48, 28], [55, 18], [45, 13], [35, 30], [28, 41], [40, 45], [45, 55], [40, 66]],
  // Japan
  [[130, 31], [136, 34], [140, 35], [142, 40], [142, 45], [139, 41], [134, 35]],
  // Indonesia & Philippines (simplified)
  [[95, 5], [106, -6], [115, -8], [125, -9], [134, -4], [141, -3], [141, -9], [130, -8], [120, -5], [110, -2], [104, 2]],
  [[118, 7], [122, 18], [126, 12], [125, 6]],
  // Australia
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -27], [150, -37], [140, -38], [132, -32], [118, -35], [114, -30]],
  // New Zealand
  [[166, -46], [172, -41], [178, -38], [175, -42], [168, -47]],
];

function inside([x, y], poly) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const W = 720, H = 330;
const px = (lon) => ((lon + 180) / 360) * W;
const py = (lat) => ((80 - lat) / 140) * H; // map shows latitudes 80°N → 60°S

const DOTS = [];
for (let lat = 78; lat >= -58; lat -= 2.6) {
  for (let lon = -178; lon <= 180; lon += 2.6) {
    if (LAND.some((poly) => inside([lon, lat], poly))) DOTS.push([px(lon), py(lat)]);
  }
}

// Order hotspots: [name, lon, lat, orders]
export const CITIES = [
  ["New York", -74, 40.7, 1240],
  ["San Francisco", -122.4, 37.8, 860],
  ["São Paulo", -46.6, -23.5, 410],
  ["London", -0.1, 51.5, 980],
  ["Berlin", 13.4, 52.5, 520],
  ["Lagos", 3.4, 6.5, 260],
  ["Dubai", 55.3, 25.2, 340],
  ["Mumbai", 72.8, 19, 690],
  ["Singapore", 103.8, 1.3, 450],
  ["Tokyo", 139.7, 35.7, 770],
  ["Sydney", 151.2, -33.9, 380],
];
const HUB = CITIES[3]; // London warehouse

function arc(a, b) {
  const [x1, y1] = [px(a[1]), py(a[2])];
  const [x2, y2] = [px(b[1]), py(b[2])];
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.min(120, Math.hypot(x2 - x1, y2 - y1) * 0.35);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export default function WorldMap() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true">
      <defs>
        <radialGradient id="pb-ping"><stop offset="0" stopColor="#a78bfa" stopOpacity=".9" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></radialGradient>
        <linearGradient id="pb-arc" x1="0" x2="1"><stop offset="0" stopColor="#34d399" /><stop offset="1" stopColor="#a78bfa" /></linearGradient>
        <linearGradient id="pb-scan" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" stopOpacity="0" /><stop offset=".5" stopColor="#a78bfa" stopOpacity=".18" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0" /></linearGradient>
        <clipPath id="pb-map-clip"><rect width={W} height={H} rx="12" /></clipPath>
      </defs>
      <g clipPath="url(#pb-map-clip)">
        {DOTS.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="1.6" fill="#7c8aa5" opacity=".6" />
        ))}
        <rect x="-120" y="0" width="120" height={H} fill="url(#pb-scan)">
          <animate attributeName="x" from="-120" to={W} dur="5s" repeatCount="indefinite" />
        </rect>
        {CITIES.filter((c) => c !== HUB).map((c) => (
          <path key={c[0]} d={arc(c, HUB)} className="pb-arc" fill="none" stroke="url(#pb-arc)" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
        ))}
        {CITIES.map(([name, lon, lat, orders], i) => {
          const x = px(lon), y = py(lat), r = 3 + orders / 300;
          return (
            <g key={name}>
              <circle cx={x} cy={y} r={r * 3} fill="url(#pb-ping)">
                <animate attributeName="r" values={`${r};${r * 4};${r}`} dur="2.4s" begin={`${(i * 0.37) % 2.4}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values=".9;0;.9" dur="2.4s" begin={`${(i * 0.37) % 2.4}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={y} r={r} fill={name === HUB[0] ? "#34d399" : "#c4b5fd"} stroke="#070910" strokeWidth="1.5" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
