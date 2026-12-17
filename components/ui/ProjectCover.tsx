"use client";
import { useId } from "react";
import { useReducedMotion } from "motion/react";
import type { Glyph } from "@/data/projects";

const A = "#00FCC4";
const SOFT = "#7DFFE1";
const DARK = "#0a1412";
const MONO = "'JetBrains Mono Variable', monospace";

type Layers = { bg?: React.ReactNode; art: React.ReactNode };

/**
 * Generated, lightly animated cover art for each project (no screenshots yet).
 * Two layers: a full-bleed background that fills any box, and the artwork itself,
 * which always stays fully visible whatever the card's shape.
 * To use a real screenshot instead, swap this for an <Image> in the project card.
 */
export default function ProjectCover({ glyph, className = "" }: { glyph: Glyph; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const still = useReducedMotion() ?? false;
  const glow = GLOW[glyph];
  const { bg, art } = ART[glyph](id, still);

  return (
    <div className={`relative h-full w-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0c1a17" />
            <stop offset="1" stopColor="#050908" />
          </linearGradient>
          <radialGradient id={`gl-${id}`} cx={glow[0]} cy={glow[1]} r="0.65">
            <stop offset="0" stopColor={A} stopOpacity="0.3" />
            <stop offset="1" stopColor={A} stopOpacity="0" />
          </radialGradient>
          <pattern id={`gr-${id}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" fill="none" stroke={A} strokeOpacity="0.07" />
          </pattern>
          <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={A} stopOpacity="0.5" />
            <stop offset="1" stopColor={A} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect x="-300" y="-200" width="1200" height="800" fill={`url(#bg-${id})`} />
        <rect x="-300" y="-200" width="1200" height="800" fill={`url(#gr-${id})`} />
        <rect width="600" height="400" fill={`url(#gl-${id})`} />
        {bg}
      </svg>
      <svg viewBox="0 0 600 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
        {art}
      </svg>
    </div>
  );
}

const GLOW: Record<Glyph, [string, string]> = {
  ai: ["0.5", "0.5"],
  fish: ["0.75", "0.2"],
  plane: ["0.72", "0.3"],
  home: ["0.35", "0.3"],
  health: ["0.5", "0.55"],
  records: ["0.7", "0.25"],
  globe: ["0.5", "0.42"],
  layout: ["0.3", "0.3"],
  portfolio: ["0.6", "0.4"],
};

const ART: Record<Glyph, (id: string, still: boolean) => Layers> = {
  ai: () => {
    const layers = [
      { x: 150, ys: [110, 170, 230, 290] },
      { x: 300, ys: [80, 140, 200, 260, 320] },
      { x: 450, ys: [140, 200, 260] },
    ];
    const edges: React.ReactNode[] = [];
    layers.slice(0, -1).forEach((l, li) => {
      const next = layers[li + 1];
      l.ys.forEach((y1, a) =>
        next.ys.forEach((y2, b) => {
          const hot = (a + b + li) % 4 === 0;
          edges.push(
            <line
              key={`${li}-${a}-${b}`}
              x1={l.x}
              y1={y1}
              x2={next.x}
              y2={y2}
              stroke={A}
              strokeOpacity={hot ? 0.75 : 0.14}
              strokeWidth={hot ? 1.6 : 1}
              strokeDasharray={hot ? "4 12" : undefined}
              className={hot ? "cv-flow" : undefined}
            />,
          );
        }),
      );
    });
    return {
      art: (
        <g>
          {edges}
          {layers.map((l, li) =>
            l.ys.map((y, i) => (
              <g key={`n${li}${i}`}>
                <circle cx={l.x} cy={y} r="13" fill={DARK} stroke={A} strokeOpacity="0.7" strokeWidth="1.5" />
                <circle cx={l.x} cy={y} r="5" fill={A} className="cv-pulse" style={{ animationDelay: `${(li * 5 + i) * 0.18}s` }} />
              </g>
            )),
          )}
          <text x="300" y="44" textAnchor="middle" fontFamily={MONO} fontSize="14" fill={SOFT} opacity="0.85">
            model.predict(input)
          </text>
        </g>
      ),
    };
  },

  fish: (id, still) => {
    const fish = [
      { y: 235, s: 1.15, d: 0, dur: 12 },
      { y: 300, s: 0.8, d: -5, dur: 15 },
      { y: 200, s: 0.65, d: -9, dur: 18 },
      { y: 335, s: 1, d: -2.5, dur: 13 },
      { y: 265, s: 0.7, d: -7.5, dur: 16 },
      { y: 215, s: 0.9, d: -11, dur: 14 },
    ];
    const wave = (y: number) =>
      `M-400 ${y} ${Array.from({ length: 14 }, (_, i) => `Q ${-400 + i * 100 + 50} ${y + (i % 2 ? 14 : -14)} ${-400 + i * 100 + 100} ${y}`).join(" ")}`;
    return {
      bg: (
        <g>
          <rect x="-300" y="150" width="1200" height="450" fill={`url(#fade-${id})`} opacity="0.35" />
          <g className="cv-wave">
            <path d={wave(150)} fill="none" stroke={A} strokeOpacity="0.7" strokeWidth="2" />
          </g>
          <g className="cv-wave" style={{ animationDuration: "9s" }}>
            <path d={wave(168)} fill="none" stroke={A} strokeOpacity="0.3" strokeWidth="1.5" />
          </g>
          {[90, 200, 330, 420, 520].map((x, i) => (
            <circle key={x} cx={x} cy="392" r={3 + (i % 3)} fill="none" stroke={SOFT} strokeWidth="1.5" className="cv-bubble" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}
        </g>
      ),
      art: (
        <g>
          {/* sun driven by the weather API */}
          <g transform="translate(470 78)">
            <g className="cv-spin">
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} x1="0" y1="-40" x2="0" y2="-52" stroke={A} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30})`} />
              ))}
            </g>
            <circle r="28" fill={A} />
          </g>
          {fish.map((f, i) => (
            <g key={i} className={still ? undefined : "cv-swim"} style={{ animationDelay: `${f.d}s`, animationDuration: `${f.dur}s` }}>
              <g transform={`translate(${still ? 130 + i * 70 : 0} ${f.y}) scale(${f.s})`}>
                <path d="M-30 0 C -18 -18, 18 -18, 30 0 C 18 18, -18 18, -30 0 Z" fill={A} fillOpacity="0.9" />
                <path d="M-28 0 L-50 -15 L-44 0 L-50 15 Z" fill={A} fillOpacity="0.7" />
                <circle cx="16" cy="-4" r="3" fill={DARK} />
              </g>
            </g>
          ))}
          {/* bonus treasure chest */}
          <g transform="translate(96 326)" stroke={A} strokeWidth="2" fill={DARK}>
            <rect x="0" y="14" width="60" height="34" rx="4" />
            <path d="M0 18 Q30 -8 60 18" />
            <rect x="25" y="20" width="10" height="12" rx="2" fill={A} />
          </g>
          <g transform="translate(70 46)">
            <rect width="150" height="40" rx="10" fill={DARK} stroke={A} strokeOpacity="0.5" />
            <text x="18" y="26" fontFamily={MONO} fontSize="15" fill={SOFT}>
              COUNT: 07
            </text>
          </g>
        </g>
      ),
    };
  },

  plane: (_, still) => {
    const route = "M110 300 C 200 120, 390 95, 490 205";
    return {
      bg: (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx="300" cy="470" rx={380 - i * 64} ry={200 - i * 34} fill="none" stroke={A} strokeOpacity={0.08 + i * 0.03} />
          ))}
        </g>
      ),
      art: (
        <g>
          <path d={route} fill="none" stroke={A} strokeOpacity="0.85" strokeWidth="2.5" strokeDasharray="2 12" strokeLinecap="round" className="cv-flow" />
          {[
            [110, 300],
            [490, 205],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="22" fill={A} fillOpacity="0.15" className="cv-pulse" style={{ animationDelay: `${i * 0.8}s` }} />
              <path d="M0 6 C -14 -8, -10 -26, 0 -26 C 10 -26, 14 -8, 0 6 Z" fill={A} transform="translate(0 -4)" />
              <circle cy="-20" r="4.5" fill={DARK} />
            </g>
          ))}
          <g transform={still ? "translate(310 128) rotate(-6)" : undefined}>
            <path
              d="M18 0 L-6 -4 L-12 -20 L-18 -20 L-14 -4 L-24 -3 L-28 -10 L-32 -10 L-30 0 L-32 10 L-28 10 L-24 3 L-14 4 L-18 20 L-12 20 L-6 4 Z"
              fill={SOFT}
            />
            {!still && <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={route} />}
          </g>
          <g fontFamily={MONO} fontSize="13" fill={SOFT} opacity="0.85" textAnchor="middle">
            <text x="300" y="46">FLIGHTS · HOTELS · TOURS</text>
            <text x="300" y="68" opacity="0.6">
              TRANSPORT · FOOD
            </text>
          </g>
        </g>
      ),
    };
  },

  home: () => {
    const cards = [
      { x: 95, d: 0 },
      { x: 240, d: -1.5 },
      { x: 385, d: -3 },
    ];
    return {
      art: (
        <g transform="translate(300 214) scale(0.92) translate(-300 -214)">
          {cards.map((c, i) => (
            <g key={i} className="cv-float" style={{ animationDelay: `${c.d}s` }}>
              <rect x={c.x} y="105" width="120" height="190" rx="14" fill={DARK} stroke={A} strokeOpacity={i === 1 ? 0.9 : 0.35} strokeWidth="1.5" />
              <rect x={c.x + 12} y="117" width="96" height="100" rx="9" fill={A} fillOpacity="0.08" />
              {i === 0 && (
                <g stroke={A} strokeWidth="2.5" fill="none" strokeLinecap="round">
                  <path d={`M${c.x + 40} 150 L${c.x + 80} 150 L${c.x + 70} 128 L${c.x + 50} 128 Z`} fill={A} fillOpacity="0.3" />
                  <path d={`M${c.x + 60} 150 V 198 M${c.x + 45} 200 H ${c.x + 75}`} />
                </g>
              )}
              {i === 1 && (
                <g>
                  <path d={`M${c.x + 44} 178 H ${c.x + 76} L ${c.x + 72} 205 H ${c.x + 48} Z`} fill={A} fillOpacity="0.85" />
                  <path d={`M${c.x + 60} 178 C ${c.x + 40} 165, ${c.x + 38} 140, ${c.x + 50} 128 C ${c.x + 62} 142, ${c.x + 64} 160, ${c.x + 60} 178 Z`} fill={A} fillOpacity="0.55" />
                  <path d={`M${c.x + 60} 178 C ${c.x + 82} 166, ${c.x + 86} 146, ${c.x + 78} 134 C ${c.x + 66} 146, ${c.x + 60} 162, ${c.x + 60} 178 Z`} fill={A} fillOpacity="0.75" />
                </g>
              )}
              {i === 2 && (
                <g stroke={A} strokeWidth="2.5" fill="none" strokeLinecap="round">
                  <path d={`M${c.x + 30} 185 V 160 Q ${c.x + 30} 150 ${c.x + 40} 150 H ${c.x + 80} Q ${c.x + 90} 150 ${c.x + 90} 160 V 185`} fill={A} fillOpacity="0.2" />
                  <path d={`M${c.x + 24} 185 H ${c.x + 96} V 172 M${c.x + 24} 185 V 172 M${c.x + 34} 185 V 200 M${c.x + 86} 185 V 200`} />
                </g>
              )}
              <rect x={c.x + 12} y="232" width="70" height="9" rx="4.5" fill={SOFT} fillOpacity="0.7" />
              <rect x={c.x + 12} y="250" width="44" height="9" rx="4.5" fill={A} fillOpacity="0.35" />
              <circle cx={c.x + 96} cy="268" r="13" fill={i === 1 ? A : "none"} stroke={A} strokeWidth="1.5" />
              <path d={`M${c.x + 90} 268 H ${c.x + 102} M${c.x + 96} 262 V 274`} stroke={i === 1 ? DARK : A} strokeWidth="2" />
            </g>
          ))}
          <g transform="translate(480 52)">
            <path d="M-30 -12 H -22 L -14 14 H 16 L 24 -4 H -18" fill="none" stroke={A} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="-10" cy="23" r="4" fill={A} />
            <circle cx="12" cy="23" r="4" fill={A} />
            <circle cx="24" cy="-16" r="11" fill={A} className="cv-pulse" />
            <text x="24" y="-11.5" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK}>
              3
            </text>
          </g>
        </g>
      ),
    };
  },

  health: (_, still) => {
    const ecg = "M-300 230 H160 L178 230 L194 160 L212 300 L230 196 L246 230 H320 L338 230 L354 140 L372 310 L390 205 L406 230 H900";
    return {
      bg: (
        <g>
          <path d={ecg} fill="none" stroke={A} strokeOpacity="0.18" strokeWidth="3" />
          <path d={ecg} fill="none" stroke={A} strokeWidth="3.5" strokeLinejoin="round" pathLength={1} className={still ? undefined : "cv-draw"} />
        </g>
      ),
      art: (
        <g>
          <g transform="translate(96 48)">
            <rect width="72" height="72" rx="18" fill={A} />
            <path d="M36 18 V54 M18 36 H54" stroke={DARK} strokeWidth="9" strokeLinecap="round" />
          </g>
          <g transform="translate(400 36)">
            <rect width="140" height="104" rx="12" fill={DARK} stroke={A} strokeOpacity="0.45" />
            <rect width="140" height="24" rx="12" fill={A} fillOpacity="0.25" />
            {Array.from({ length: 12 }, (_, i) => (
              <rect
                key={i}
                x={12 + (i % 4) * 31}
                y={33 + Math.floor(i / 4) * 22}
                width="23"
                height="14"
                rx="4"
                fill={A}
                fillOpacity={i === 6 ? 1 : 0.16}
                className={i === 6 ? "cv-pulse" : undefined}
              />
            ))}
          </g>
          <g transform="translate(468 328) rotate(-28)">
            <rect x="-44" y="-15" width="88" height="30" rx="15" fill={DARK} stroke={A} strokeWidth="2" />
            <path d="M0 -15 H 29 A 15 15 0 0 1 29 15 H 0 Z" fill={A} />
          </g>
        </g>
      ),
    };
  },

  records: () => ({
    art: (
      <g transform="translate(300 200) scale(0.9) translate(-300 -200)">
        <g transform="translate(60 44)">
          <rect width="480" height="46" rx="23" fill={DARK} stroke={A} strokeOpacity="0.55" />
          <circle cx="30" cy="22" r="9" fill="none" stroke={A} strokeWidth="2.5" />
          <path d="M37 29 L44 36" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
          <text x="58" y="29" fontFamily={MONO} fontSize="14" fill={SOFT} opacity="0.9">
            name: &quot;Perera&quot; · year: 2
          </text>
          <rect x="286" y="13" width="2" height="20" fill={A} className="cv-blink" />
        </g>
        <g transform="translate(60 112)">
          <rect width="480" height="34" rx="8" fill={A} fillOpacity="0.22" />
          {[20, 150, 290, 400].map((x) => (
            <rect key={x} x={x} y="13" width="60" height="8" rx="4" fill={SOFT} />
          ))}
          {Array.from({ length: 5 }, (_, r) => (
            <g key={r} className="cv-row" style={{ animationDelay: `${r * 0.3}s` }}>
              <rect y={46 + r * 38} width="480" height="30" rx="7" fill={A} fillOpacity={r === 1 ? 0.14 : 0.05} stroke={r === 1 ? A : "none"} strokeOpacity="0.6" />
              <rect x="20" y={57 + r * 38} width="90" height="8" rx="4" fill={SOFT} fillOpacity="0.6" />
              <rect x="150" y={57 + r * 38} width="110" height="8" rx="4" fill={SOFT} fillOpacity="0.35" />
              <rect x="290" y={57 + r * 38} width="60" height="8" rx="4" fill={SOFT} fillOpacity="0.35" />
              <rect x="400" y={55 + r * 38} width="60" height="12" rx="6" fill={A} fillOpacity="0.5" />
            </g>
          ))}
        </g>
        <g fontFamily={MONO} fontSize="12" fontWeight="600">
          {["GET", "POST", "PUT", "DELETE"].map((m, i) => (
            <g key={m} transform={`translate(${60 + i * 92} 352)`}>
              <rect width={m.length * 9 + 26} height="26" rx="13" fill={i === 0 ? A : DARK} stroke={A} strokeOpacity="0.6" />
              <text x="13" y="17.5" fill={i === 0 ? DARK : SOFT}>
                {m}
              </text>
            </g>
          ))}
        </g>
      </g>
    ),
  }),

  globe: (_, still) => ({
    art: (
      <g>
        <g transform="translate(300 200) scale(0.95)">
          <rect x="-95" y="-185" width="190" height="370" rx="30" fill={DARK} stroke={A} strokeOpacity="0.6" strokeWidth="2" />
          <rect x="-30" y="-173" width="60" height="9" rx="4.5" fill={A} fillOpacity="0.3" />
          <g transform="translate(0 -62)">
            <circle r="62" fill={A} fillOpacity="0.12" stroke={A} strokeWidth="2" />
            {[0, 1, 2].map((i) => (
              <ellipse key={i} rx={still ? 62 - i * 22 : 62} ry="62" fill="none" stroke={A} strokeOpacity="0.7" strokeWidth="1.4">
                {!still && <animate attributeName="rx" values="62;0;62" dur="5s" begin={`${-i * 1.66}s`} repeatCount="indefinite" />}
              </ellipse>
            ))}
            <path d="M-62 0 H62 M-54 -30 H54 M-54 30 H54" stroke={A} strokeOpacity="0.45" />
          </g>
          <g transform="translate(64 -150)">
            <circle r="20" fill={A} className="cv-pulse" />
            <text y="7" textAnchor="middle" fontSize="20" fontWeight="700" fill={DARK}>
              ?
            </text>
          </g>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={i % 2 ? 6 : -78}
              y={30 + Math.floor(i / 2) * 50}
              width="72"
              height="38"
              rx="10"
              fill={i === 2 ? A : "none"}
              fillOpacity={i === 2 ? 0.9 : 0}
              stroke={A}
              strokeOpacity="0.55"
            />
          ))}
          <text x="-42" y="104" textAnchor="middle" fontSize="12" fill={DARK} fontWeight="600" fontFamily="Poppins, sans-serif">
            Sri Lanka
          </text>
          {[0, 1, 2].map((i) => (
            <path key={i} transform={`translate(${-24 + i * 24} 158) scale(0.55)`} d="M0 -12 L3.5 -4 L12 -4 L5 1.5 L7.5 10 L0 5 L-7.5 10 L-5 1.5 L-12 -4 L-3.5 -4 Z" fill={A} />
          ))}
        </g>
        <g fontFamily={MONO} fontSize="13" fill={SOFT} opacity="0.75">
          <text x="70" y="70">GET /v3.1/all</text>
          <text x="530" y="350" textAnchor="end">
            score: 120
          </text>
        </g>
      </g>
    ),
  }),

  layout: () => ({
    art: (
      <g transform="translate(300 200) scale(0.92) translate(-300 -200)">
        <g transform="translate(60 40)">
          <rect width="480" height="320" rx="16" fill={DARK} stroke={A} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M0 36 H480" stroke={A} strokeOpacity="0.35" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={20 + i * 16} cy="18" r="5" fill={A} fillOpacity={0.9 - i * 0.3} />
          ))}
          <rect x="14" y="50" width="96" height="256" rx="10" fill={A} fillOpacity="0.07" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x="28" y={68 + i * 34} width={i === 1 ? 68 : 56} height="12" rx="6" fill={A} fillOpacity={i === 1 ? 0.9 : 0.25} />
          ))}
          <rect x="124" y="50" width="342" height="132" rx="12" fill={A} fillOpacity="0.12" stroke={A} strokeOpacity="0.4" strokeDasharray="5 6" />
          <circle cx="295" cy="116" r="26" fill={A} />
          <path d="M287 102 L309 116 L287 130 Z" fill={DARK} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={124 + i * 117} y="196" width="108" height="110" rx="10" fill={A} fillOpacity="0.06" stroke={A} strokeOpacity="0.3" />
              <rect x={136 + i * 117} y="212" width="60" height="9" rx="4.5" fill={SOFT} fillOpacity="0.6" />
              <rect x={136 + i * 117} y="230" width="80" height="7" rx="3.5" fill={SOFT} fillOpacity="0.25" />
              <rect x={136 + i * 117} y="244" width="70" height="7" rx="3.5" fill={SOFT} fillOpacity="0.25" />
              <rect x={136 + i * 117} y="274" width="84" height="18" rx="9" fill={A} fillOpacity={i === 0 ? 0.85 : 0.25} />
            </g>
          ))}
        </g>
        <g className="cv-cursor">
          <path d="M430 250 L430 282 L438 274 L444 288 L450 285 L444 271 L455 271 Z" fill={SOFT} stroke={DARK} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      </g>
    ),
  }),

  portfolio: () => ({
    art: (
      <g transform="translate(300 200) scale(0.92) translate(-300 -200)">
        <g transform="translate(70 50)">
          <rect width="460" height="300" rx="16" fill={DARK} stroke={A} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M0 36 H460" stroke={A} strokeOpacity="0.35" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={20 + i * 16} cy="18" r="5" fill={A} fillOpacity={0.9 - i * 0.3} />
          ))}
          <rect x="120" y="11" width="220" height="14" rx="7" fill={A} fillOpacity="0.12" />
          <text x="40" y="150" fontSize="62" fontWeight="700" fill={A} fontFamily="Poppins, sans-serif">
            &lt;/&gt;
          </text>
          <rect x="40" y="180" width="170" height="12" rx="6" fill={SOFT} fillOpacity="0.7" />
          <rect x="40" y="202" width="120" height="10" rx="5" fill={SOFT} fillOpacity="0.3" />
          <rect x="40" y="236" width="96" height="30" rx="8" fill={A} />
          <circle cx="350" cy="150" r="62" fill={A} fillOpacity="0.12" stroke={A} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="6 8" className="cv-spin" />
          <circle cx="350" cy="150" r="40" fill={A} fillOpacity="0.85" />
          <text x="350" y="162" textAnchor="middle" fontSize="32" fontWeight="700" fill={DARK} fontFamily="Poppins, sans-serif">
            H
          </text>
          {["M", "E", "R", "N"].map((l, i) => (
            <g key={l} transform={`translate(${290 + i * 40} 255)`}>
              <circle r="15" fill={DARK} stroke={A} strokeOpacity="0.7" />
              <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={SOFT} fontFamily="Poppins, sans-serif">
                {l}
              </text>
            </g>
          ))}
        </g>
      </g>
    ),
  }),
};
