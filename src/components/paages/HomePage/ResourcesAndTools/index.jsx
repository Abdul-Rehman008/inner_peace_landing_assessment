"use client";

import { useState } from "react";

const ResourcesAndTools = () => {
  const [activeTab, setActiveTab] = useState("meditations");

  const tabs = [
    { id: "meditations", label: "Meditations" },
    { id: "courses", label: "Courses" },
    { id: "tools", label: "Tools" },
  ];

  const resources = {
    meditations: [
      {
        thumbnail: "morning-meditation",
        title: "Morning Meditation",
        description:
          "Start your day with clarity and intention through our 15-minute morning practice.",
      },
      {
        thumbnail: "stress-relief",
        title: "Stress Relief Session",
        description:
          "Quick 10-minute guided meditation for immediate stress and anxiety relief.",
      },
      {
        thumbnail: "sleep-meditation",
        title: "Sleep Meditation",
        description:
          "Peaceful bedtime meditation to help you unwind and prepare for restful sleep.",
      },
    ],
    courses: [
      {
        thumbnail: "mbsr-course",
        title: "8-Week MBSR Program",
        description:
          "Comprehensive Mindfulness-Based Stress Reduction course with certified instructors.",
      },
      {
        thumbnail: "leadership-course",
        title: "Mindful Leadership",
        description:
          "Develop presence and emotional intelligence for effective leadership.",
      },
      {
        thumbnail: "beginner-course",
        title: "Beginner's Journey",
        description:
          "30-day introduction to mindfulness with daily lessons and practices.",
      },
    ],
    tools: [
      {
        thumbnail: "timer-tool",
        title: "Meditation Timer",
        description:
          "Customizable timer with ambient sounds and interval bells for your practice.",
      },
      {
        thumbnail: "mood-tracker",
        title: "Mood Tracker",
        description:
          "Monitor your emotional patterns and see how mindfulness impacts your well-being.",
      },
      {
        thumbnail: "breathing-tool",
        title: "Breathing Exercises",
        description:
          "Interactive breathing patterns for different situations and energy levels.",
      },
    ],
  };

  return (
    <section id="resources">
      <h2 className="section-title">Resources &amp; Tools</h2>
      <p className="section-subtitle">
        Everything you need to support your mindfulness practice
      </p>

      <div className="resource-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          id={tab.id}
          className={`tab-content ${activeTab === tab.id ? "active" : ""}`}
        >
          <div className="resource-list">
            {resources[tab.id].map((item, i) => (
              <div className="resource-card" key={i}>
                <div className="resource-image">
                  <div className={`resource-thumbnail ${item.thumbnail}`}></div>
                </div>
                <div className="resource-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ResourcesAndTools;
