"use client";

import FeatureShowcase from "../FeatureShowcase";
import Stats from "../Stats";

const DiscoverMindfulness = () => {
  const floatingCards = [
    {
      icon: "🧠",
      title: "Rewire Your Brain",
      text: "Neuroplasticity in action - just 10 minutes daily physically reshapes your brain for better focus and emotional control.",
    },
    {
      icon: "⚡",
      title: "Instant Calm",
      text: "Access immediate stress relief through proven breathing techniques that activate your parasympathetic nervous system.",
    },
    {
      icon: "🎯",
      title: "Peak Performance",
      text: "Achieve flow states more easily and unlock your full potential in work, creativity, and personal growth.",
    },
  ];

  return (
    <section id="about">
      <h2 className="section-title">Discover Mindfulness</h2>
      <p className="section-subtitle">
        Transform your mind, transform your life
      </p>

      <div className="about-floating-cards">
        {floatingCards.map((card, index) => (
          <div className="floating-card" key={index}>
            <div className="card-icon">
              <div className="icon-wrapper">{card.icon}</div>
            </div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
      <Stats />
      <FeatureShowcase />
    </section>
  );
};
export default DiscoverMindfulness;
