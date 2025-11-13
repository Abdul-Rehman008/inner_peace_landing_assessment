"use client";

import React from "react";

const Stats = () => {
  const statsData = [
    { value: "85%", desc: "Stress Reduction" },
    { value: "3X", desc: "Better Focus" },
    { value: "10K+", desc: "Happy Members" },
    { value: "4.9★", desc: "User Rating" },
  ];

  return (
    <div className="stats-banner">
      {statsData.map((stat, index) => (
        <div className="stat-block" key={index}>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-desc">{stat.desc}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
