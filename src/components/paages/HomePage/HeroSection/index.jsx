"use client";
import Link from "next/link";

const HeroSection = () => {
  const networkLines = Array(8).fill("network-line");
  const networkDots = Array(12).fill("network-dot");
  const breathingCircles = Array(4).fill("breathing-circle");
  const zenStones = Array(3).fill("zen-stone");
  const mandalaCircles = Array(3).fill("mandala-circle");

  return (
    <section id="hero">
      <div className="network-bg">
        {networkLines.map((_, i) => (
          <div key={`line-${i}`} className="network-line"></div>
        ))}
        {networkDots.map((_, i) => (
          <div key={`dot-${i}`} className="network-dot"></div>
        ))}
      </div>

      <div className="peace-bg">
        {breathingCircles.map((_, i) => (
          <div key={`circle-${i}`} className="breathing-circle"></div>
        ))}
      </div>

      <div className="floating-elements">
        {zenStones.map((_, i) => (
          <div key={`stone-${i}`} className="zen-stone"></div>
        ))}
      </div>

      <div className="mandala-bg">
        {mandalaCircles.map((_, i) => (
          <div key={`mandala-${i}`} className="mandala-circle"></div>
        ))}
      </div>

      <div className="hero-content">
        <h1>Find Your Inner Peace</h1>
        <p>
          Journey towards mental wellness through mindfulness, meditation, and
          self-discovery
        </p>
        <Link href="#about" className="cta-button">
          Begin Your Journey
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
