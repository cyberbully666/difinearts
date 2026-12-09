import React from "react";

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

// Same layout as the rest of the page: left-aligned heading, then a row of four.
export default function WhyArt() {
  return (
    <section className="df-section df-why" aria-labelledby="df-why-title">
      <div className="df-section-head">
        <h2 id="df-why-title">Why art at work</h2>
      </div>
      <ul className="df-steps df-why-list">
        {POINTS.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
