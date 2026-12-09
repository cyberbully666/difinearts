import React from "react";
import "./WhyArt.css";

const POINTS = [
  {
    title: "Bare walls say nothing.",
    text: "Original art says a great deal about the people behind them.",
  },
  {
    title: "A place people want to be.",
    text: "Original art makes an office feel considered and alive, for your team and for every visitor.",
  },
  {
    title: "Something new to talk about.",
    text: "Each exhibition sparks conversation and introduces people to artists they would not otherwise meet.",
  },
  {
    title: "Your culture, on the walls.",
    text: "Every collection is chosen to reflect who you are as a company, and it evolves as you do.",
  },
];

// An original illustration: a bright gallery hall, a visitor in front of a tall wall.
function Scene() {
  return (
    <svg
      className="df-why-scene"
      viewBox="0 0 1335 1178"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dfw-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f8f8" />
          <stop offset="1" stopColor="#e4e8ea" />
        </linearGradient>
        <linearGradient id="dfw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfdfc" />
          <stop offset="1" stopColor="#eeeeec" />
        </linearGradient>
        <linearGradient id="dfw-wall-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.07" />
          <stop offset="0.05" stopColor="#000" stopOpacity="0" />
          <stop offset="0.95" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="dfw-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#ececea" />
          <stop offset="1" stopColor="#d2d2d0" />
        </linearGradient>
        <linearGradient id="dfw-floor-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3e4e4" />
          <stop offset="1" stopColor="#c6c7c8" />
        </linearGradient>
        <linearGradient id="dfw-floor-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5c5c5a" />
          <stop offset="1" stopColor="#262625" />
        </linearGradient>
        <pattern id="dfw-slats" width="16" height="12" patternUnits="userSpaceOnUse">
          <rect width="16" height="12" fill="#c9c9c7" />
          <rect width="7" height="12" fill="#ebebe9" />
        </pattern>
        <filter id="dfw-blur" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <linearGradient id="dfw-shirt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f1f1f0" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6e6e4" />
        </linearGradient>
      </defs>

      {/* far glass walls */}
      <rect width="1335" height="1178" fill="url(#dfw-glass)" />
      <g stroke="#cfd5d8" strokeWidth="3" fill="none">
        {[40, 125, 210, 1125, 1210, 1295].map((x) => (
          <line key={x} x1={x} y1="210" x2={x} y2="830" />
        ))}
        {[330, 450, 570, 690].map((y) => (
          <g key={y}>
            <line x1="0" y1={y} x2="313" y2={y} />
            <line x1="1090" y1={y} x2="1335" y2={y} />
          </g>
        ))}
      </g>

      {/* ceiling slats */}
      <rect x="0" y="0" width="313" height="210" fill="url(#dfw-slats)" />
      <rect x="1090" y="0" width="245" height="210" fill="url(#dfw-slats)" />
      <rect x="0" y="190" width="313" height="30" fill="#e6e8e9" />
      <rect x="1090" y="190" width="245" height="30" fill="#e6e8e9" />

      {/* light floor beside the wall */}
      <rect x="0" y="830" width="1335" height="170" fill="url(#dfw-floor-light)" />

      {/* column */}
      <rect x="110" y="210" width="122" height="640" fill="url(#dfw-col)" />
      <rect x="110" y="838" width="122" height="14" fill="#cfcfcd" opacity="0.7" />

      {/* the tall wall */}
      <rect x="313" y="0" width="777" height="992" fill="url(#dfw-wall)" />
      <rect x="313" y="0" width="777" height="992" fill="url(#dfw-wall-edge)" />

      {/* dark polished floor */}
      <rect x="0" y="992" width="1335" height="186" fill="url(#dfw-floor-dark)" />
      <rect x="313" y="984" width="777" height="10" fill="#000" opacity="0.07" />

      {/* the visitor, seen from behind */}
      <g transform="translate(0 24)">
      <ellipse cx="690" cy="1142" rx="96" ry="13" fill="#000" opacity="0.5" filter="url(#dfw-blur)" />
      <path d="M652 962 L690 962 L688 1122 L660 1122 Z" fill="#cdced0" />
      <path d="M690 962 L728 962 L722 1122 L694 1122 Z" fill="#c4c5c7" />
      <ellipse cx="672" cy="1129" rx="23" ry="9" fill="#f6f6f5" stroke="#b8b8b6" />
      <ellipse cx="710" cy="1129" rx="23" ry="9" fill="#f6f6f5" stroke="#b8b8b6" />
      <path d="M648 818 C664 804 716 804 732 818 L744 902 L737 968 L643 968 L636 902 Z" fill="url(#dfw-shirt)" stroke="#dcdcda" />
      <path d="M648 820 L626 906 L640 910 L656 842 Z" fill="#f3f3f2" stroke="#dcdcda" />
      <path d="M732 820 L754 906 L740 910 L724 842 Z" fill="#eeeeed" stroke="#dcdcda" />
      <circle cx="633" cy="916" r="7" fill="#e6c3ab" />
      <circle cx="747" cy="916" r="7" fill="#e6c3ab" />
      <ellipse cx="690" cy="806" rx="9" ry="13" fill="#e6c3ab" />
      <path d="M667 768 C662 730 718 728 713 768 C717 802 719 832 706 846 L675 846 C662 832 664 802 667 768 Z" fill="#6a4a38" />
      </g>
    </svg>
  );
}

export default function WhyArt() {
  return (
    <section className="df-why" aria-labelledby="df-why-title">
      <div className="df-why-stage">
        <Scene />
        <div className="df-why-text">
          <h2 id="df-why-title">Why art at work</h2>
          <span className="df-why-rule" aria-hidden="true" />
          <ul>
            {POINTS.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
