import React from "react";
import "./WhyArt.css";
import scene from "../assets/why-art.webp";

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

export default function WhyArt() {
  return (
    <section className="df-why" aria-labelledby="df-why-title">
      <div className="df-why-stage">
        <img
          className="df-why-scene"
          src={scene}
          alt="A visitor standing in front of a tall white wall in a bright, open gallery hall"
          width="1335"
          height="1178"
          loading="lazy"
          decoding="async"
        />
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
