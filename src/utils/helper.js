"use client";

import { useEffect } from "react";

export default function useInnerPeaceHelpers() {
  useEffect(() => {
    const toggleMenu = () => {
      const menuToggle = document.querySelector(".menu-toggle");
      const navLinks = document.querySelector(".nav-links");
      if (menuToggle && navLinks) {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
      }
    };

    const menuToggle = document.querySelector(".menu-toggle");
    if (menuToggle) menuToggle.addEventListener("click", toggleMenu);

    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const menuToggle = document.querySelector(".menu-toggle");
        const navLinksContainer = document.querySelector(".nav-links");
        if (menuToggle && navLinksContainer) {
          menuToggle.classList.remove("active");
          navLinksContainer.classList.remove("active");
        }
      });
    });

    const sections = document.querySelectorAll("section");
    const menuItems = document.querySelectorAll(".nav-link");

    const handleScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute("id");
        }
      });

      menuItems.forEach((link) => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href && href.slice(1) === current) {
          link.classList.add("active");
        }
      });
    };

    if (sections.length && menuItems.length) {
      window.addEventListener("scroll", handleScroll);
    }
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href && href !== "#") {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }
      });
    });

    const header = document.querySelector("header");
    const handleHeaderScroll = () => {
      if (!header) return;
      if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.98)";
        header.style.boxShadow = "0 2px 30px rgba(0, 0, 0, 0.1)";
      } else {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.05)";
      }
    };
    if (header) window.addEventListener("scroll", handleHeaderScroll);
    window.showTab = function (tabName) {
      const tabs = document.querySelectorAll(".tab-content");
      const buttons = document.querySelectorAll(".tab-btn");

      tabs.forEach((tab) => tab.classList.remove("active"));
      buttons.forEach((btn) => btn.classList.remove("active"));

      const targetTab = document.getElementById(tabName);
      if (targetTab) targetTab.classList.add("active");

      buttons.forEach((btn) => {
        if (btn.textContent.toLowerCase().includes(tabName.toLowerCase())) {
          btn.classList.add("active");
        }
      });
    };

    const contactForm = document.querySelector(".contact-form form");
    const handleSubmit = (e) => {
      e.preventDefault();
      alert("Thank you for reaching out! We will get back to you soon.");
      e.target.reset();
    };
    if (contactForm) contactForm.addEventListener("submit", handleSubmit);

    return () => {
      if (menuToggle) menuToggle.removeEventListener("click", toggleMenu);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleHeaderScroll);
      if (contactForm) contactForm.removeEventListener("submit", handleSubmit);
    };
  }, []);
}
