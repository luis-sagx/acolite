import { Easing, Img, interpolate, staticFile, useVideoConfig } from "remotion";
import "./pitch.css";

const enter = (frame: number, delay = 0, duration = 22) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

const paths: Record<string, string> = {
  store: "M4 10v10h16V10M3 10l2-5h14l2 5M3 10a3 3 0 0 0 4.5 2.6A3 3 0 0 0 12 10a3 3 0 0 0 4.5 2.6A3 3 0 0 0 21 10M9 20v-5h6v5",
  people: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-3.9M13 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0m3-3.2a3.4 3.4 0 0 1 0 6.5",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zM12 7a3 3 0 1 0 .01 0z",
  cake: "M3 21h18M4 21v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M4 16l3 1 2.5-1 2.5 1 2.5-1 2.5 1 3-1M8 12V8m4 4V6m4 6V8M8 5h0m4-2h0m4 2h0",
  drink: "M6 8h12l-2 13H8L6 8zm8 0 2-5h4M7 12h10",
  party: "M4 20l3-11 8 8-11 3zm4-7 3 3m2-6c1-4 4-5 7-5m-4 8c2-2 4-2 6-1M9 6l-1-3m11 14 2 2",
  bell: "M5 17h14l-2-3V9a5 5 0 1 0-10 0v5l-2 3zm5 3a2 2 0 0 0 4 0",
  chart: "M4 4v16h16M8 15l4-5 3 2 5-6m-4 0h4v4",
  search: "M10.5 4a6.5 6.5 0 1 1-.01 0zm5 11 4.5 4.5",
  star: "m12 3 2.7 5.5 6.3.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.4l6.3-.9L12 3z",
  link: "M10 8l2-2a4 4 0 0 1 6 6l-2 2M8 10l-2 2a4 4 0 0 0 6 6l2-2m-5-1 6-6",
  need: "M4 5h16v11h-6l-4 4v-4H4V5zm4 4h8m-8 3h5",
  check: "m5 12 4 4L19 6",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  spark: "M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2z",
  phone: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 15h2",
  heart: "M12 20 5 13a5 5 0 0 1 7-7 5 5 0 0 1 7 7l-7 7z",
};

export const Glyph = ({ name, size = 30 }: { name: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    aria-hidden="true">
    <path d={paths[name] ?? paths.spark} stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Brand = ({ dark = false }: { dark?: boolean }) => (
  <Img
    className={dark ? "acolite-brand acolite-brand-light" : "acolite-brand"}
    src={staticFile("acolite/logo.png")}
    alt="Acolite"
  />
);

type NetworkVariant = "problem" | "solution" | "party";
type Point = { x: number; y: number; label: string; icon: string };

const avenuePaths = [
  "M-40 164C78 169 105 135 197 135s103 32 170 32l105-3c94 0 155-71 328-19",
  "M-30 358c98 0 136-34 219-37l155-5c58 0 136 49 195 49s124-41 292-30",
  "M211-20c-5 124 57 155 59 239s-20 142 6 292",
  "M525-20c-34 119-8 174-15 243-5 63-31 166-13 289",
  "M-15 55c184 18 261-7 423-13s288 23 370 9",
  "M-5 451c128-19 216 2 344 2 160 0 248-23 427-7",
];

const node = (
  { x, y, label, icon }: Point,
  progress: number,
  highlight = false,
) => (
  <g key={label} opacity={progress} transform={`translate(${x} ${y + 22 * (1 - progress)})`}>
    <rect x={-65} y={-33} width={130} height={104} rx={22}
      fill="#301d50" opacity={0.08} transform="translate(0 5)" />
    <rect x={-65} y={-33} width={130} height={104} rx={22}
      fill={highlight ? "#ffda8c" : "#fbfaf7"} stroke={highlight ? "#dcae53" : "#ddd0ef"} />
    <svg x={-16} y={-15} width={32} height={32} viewBox="0 0 24 24"
      fill="none" stroke="#4d327e" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[icon]} />
    </svg>
    <text y={45} textAnchor="middle" fill="#392957" fontSize={16} fontWeight={730}>
      {label}
    </text>
  </g>
);

const route = (d: string, progress: number, disconnected = false) => (
  <>
    <path d={d} fill="none" stroke="#7652bf" strokeWidth={1.5}
      opacity={0.23} strokeDasharray="3 8" strokeLinecap="round" />
    <path d={d} pathLength={1} fill="none" stroke={disconnected ? "#a487c5" : "#7652bf"}
      strokeWidth={disconnected ? 3 : 4} strokeDasharray={1} strokeDashoffset={1 - progress}
      strokeLinecap="round" />
  </>
);

export const Network = ({ variant, frame }: { variant: NetworkVariant; frame: number }) => {
  const {fps} = useVideoConfig();
  const isParty = variant === "party";
  const isProblem = variant === "problem";
  const source = {
    x: isParty ? 151 : 143,
    y: isParty ? 225 : 220,
    label: isParty ? "Cumpleaños" : "Vecinos",
    icon: isParty ? "need" : "people",
  };
  const shops: Point[] = isParty
    ? [
      { x: 592, y: 91, label: "Pastelería", icon: "cake" },
      { x: 652, y: 219, label: "Bebidas", icon: "drink" },
      { x: 592, y: 347, label: "Decoración", icon: "party" },
    ]
    : [{ x: 616, y: 220, label: "Comercios", icon: "store" }];
  const center = isParty ? { x: 364, y: 243 } : { x: 378, y: 243 };
  const join = enter(frame, 12, 32);
  // In the birthday example, let the departures follow the spoken examples.
  const partyStoreEntries = [8.45, 9.86, 11.16];
  const centerReveal = isParty ? enter(frame, 5.38 * fps, 14) : enter(frame, 15);
  const firstPath = isParty ? enter(frame, 6.56 * fps, 32) : join;

  return (
    <svg className="acolite-network" viewBox="0 0 760 475"
      aria-label={isProblem ? "La desconexión entre vecinos y comercios" :
        isParty ? "Una solicitud conecta tres comercios" : "Acolite conecta a vecinos y comercios"}>
      <rect x={1} y={1} width={758} height={473} rx={32}
        fill={isProblem ? "#f1edf3" : "#efe7fa"} stroke="#ddd3e9" />
      <svg x={2} y={2} width={756} height={471} style={{ borderRadius: 30, overflow: "hidden" }}>
        {avenuePaths.map((d) => <path key={d} d={d} fill="none" stroke="#fff" strokeWidth={10} opacity={0.55} />)}
        {avenuePaths.map((d) => <path key={d} d={d} fill="none" stroke="#baa8d0" strokeDasharray="2 10" opacity={0.55} />)}
        <circle cx={center.x} cy={center.y} r={82 + 10 * Math.sin(frame / 24)}
          stroke="#7d5cb1" strokeWidth={1.5} fill="none" opacity={isProblem ? 0 : 0.10 * join} />
        <circle cx={center.x} cy={center.y} r={119 + 11 * Math.sin(frame / 28)}
          stroke="#7d5cb1" strokeWidth={1.5} fill="none" opacity={isProblem ? 0 : 0.09 * join} />
      </svg>
      {isProblem ? (
        <>
          {route("M207 242C258 242 275 189 322 211", join, true)}
          {route("M552 242C500 242 480 192 432 212", join, true)}
          <g opacity={enter(frame, 27, 17)}>
            <circle cx={378} cy={238} r={31} fill="#faf7fc" stroke="#d9cde6" />
            <path d="M369 238h18" stroke="#987eae" strokeWidth={3} strokeLinecap="round" />
          </g>
        </>
      ) : (
        <>
          {route(`M207 244C280 244 291 202 ${center.x} ${center.y}`, firstPath)}
          {shops.map((shop, index) => (
            <g key={shop.label}>
              {route(
                `M${center.x} ${center.y} C${center.x + 105} ${center.y} ${shop.x - 123} ${shop.y + 22} ${shop.x - 62} ${shop.y + 22}`,
                isParty
                  ? enter(frame, partyStoreEntries[index] * fps, 13)
                  : enter(frame, 27 + 9 * index, 36),
              )}
            </g>
          ))}
          <g opacity={centerReveal} transform={`translate(${center.x} ${center.y})`}>
            <circle r={47} fill="#fbfaf7" stroke="#d4c1ec" strokeWidth={1.5} />
            <image href={staticFile("acolite/icon.png")} x={-26} y={-26} width={52} height={52}
              preserveAspectRatio="xMidYMid meet" />
          </g>
        </>
      )}
      {node(source, enter(frame, isParty ? 1.38 * fps : 0), isParty)}
      {shops.map((shop, index) => node(
        shop, enter(frame, isParty ? partyStoreEntries[index] * fps : 8, isParty ? 13 : 22),
      ))}
      {isParty && (
        <g opacity={enter(frame, 3.97 * fps, 14)}>
          <rect x={100} y={310} width={102} height={34} rx={17} fill="#492e74" />
          <text x={151} y={332} textAnchor="middle" fill="#fff" fontSize={16} fontWeight={730}>
            $50 · Ejemplo
          </text>
        </g>
      )}
    </svg>
  );
};

const screenTitle: Record<string, string> = {
  home: "Inicio del prototipo",
  register: "Registro de negocio",
  request: "Publicación de una necesidad",
  opportunities: "Oportunidades comerciales",
  collaboration: "Oferta colaborativa",
  rewards: "Sellos y recompensas",
  performance: "Rendimiento comercial",
};

export const Product = ({
  screen,
  frame,
  focus,
}: {
  screen: string;
  frame: number;
  focus?: [number, number, number, number];
}) => {
  const entrance = enter(frame, 0, 24);
  const approach = focus ? enter(frame, 34, 61) : 0;
  const [x, y, width, height] = focus ?? [0, 0, 1, 1];
  const targetX = Math.max(0.19, Math.min(0.81, x + width / 2));
  const targetY = Math.max(0.2, Math.min(0.8, y + height / 2));

  return (
    <div className="acolite-product" style={{
      opacity: entrance,
      translate: `0 ${(1 - entrance) * 29}px`,
      rotate: `${(1 - entrance) * -1.5}deg`,
    }}>
      <div className="acolite-device">
        <div className="acolite-device-bar">
          <span className="acolite-device-lights" aria-hidden>
            <i /><i /><i />
          </span>
          <span>Acolite <b>·</b> Prototipo</span>
        </div>
        <div className="acolite-device-screen">
          <div className="acolite-device-zoom" style={{
            transformOrigin: `${targetX * 100}% ${targetY * 100}%`,
            scale: 1 + approach * 0.10,
          }}>
            <Img src={staticFile(`acolite/${screen}.webp`)} alt={screenTitle[screen] ?? "Prototipo de Acolite"} />
            {focus && <div className="acolite-device-focus" style={{
              left: `${x * 100}%`,
              top: `${y * 100}%`,
              width: `${width * 100}%`,
              height: `${height * 100}%`,
              opacity: enter(frame, 29, 21),
            }} />}
          </div>
        </div>
      </div>
    </div>
  );
};
