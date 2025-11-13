"use client";
import React from "react";
import HeroSection from "./HeroSection";
import DiscoverMindfulness from "./DiscoverMindfulness";
import MindfullnessPractices from "./MindfullnessPractices";
import ResourcesAndTools from "./ResourcesAndTools";
import ContactUs from "./ContactUs";
import useInnerPeaceHelpers from "@/utils/helper";

const HomePage = () => {
  useInnerPeaceHelpers();
  return (
    <div>
      <HeroSection />
      <DiscoverMindfulness />
      <MindfullnessPractices />
      <ResourcesAndTools />
      <ContactUs />
    </div>
  );
};

export default HomePage;
