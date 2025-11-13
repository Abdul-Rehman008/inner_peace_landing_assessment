import React from "react";

const FeatureShowcase = () => {
  const features = [
    "Science-backed techniques proven by neuroscience",
    "Personalized journey adapted to your needs",
    "Expert guidance from certified instructors",
    "Track your progress with real metrics",
    "Brought to you by Tooplate website",
  ];

  return (
    <div className="feature-showcase">
      <div className="showcase-content">
        <h3>Why Choose Inner Peace?</h3>
        <ul className="feature-list">
          {features.map((item, index) => (
            <li key={index}>
              <span className="feature-check">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FeatureShowcase;
