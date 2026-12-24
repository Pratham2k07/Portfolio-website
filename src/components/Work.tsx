import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    name: "Sankalp",
    category: "Web Application",
    tools: "React, TypeScript, Tailwind CSS",
    description:
      "Web application built with a modern, responsive interface.",
    github: "https://github.com/Pratham2k07",
    image: "/images/sankalp.svg",
  },
  {
    name: "Shuttle Management",
    category: "Web Application",
    tools: "React, TypeScript, Tailwind CSS, Vite",
    description:
      "Smart university shuttle management system for routes, schedules, and ride tracking.",
    github: "https://github.com/Pratham2k07/dbms",
    image: "/images/shuttle-management.svg",
  },
  {
    name: "OnlyHer",
    category: "Full-Stack Web App",
    tools: "React, TypeScript, Node.js, Supabase",
    description:
      "Dedicated full-stack platform designed to provide a safe and supportive digital experience.",
    github: "https://github.com/Pratham2k07/gfai",
    image: "/images/onlyher.svg",
  },
  {
    name: "PawBuddy",
    category: "Mobile Application",
    tools: "React Native, Expo, TypeScript",
    description:
      "Pet care and companion app built to help pet owners manage and connect around their pets.",
    github: "https://github.com/Pratham2k07/Pet-care-",
    image: "/images/pawbuddy.svg",
  },
  {
    name: "Jarvis AI",
    category: "Desktop AI Assistant",
    tools: "Python, JavaScript, HTML, CSS",
    description:
      "Intelligent desktop AI assistant inspired by J.A.R.V.I.S. with voice commands, wake word, and task automation.",
    github: "https://github.com/Pratham2k07/Jarvis-AI",
    image: "/images/jarvis-ai.svg",
  },
];

const Work = () => {
  useGSAP(() => {
    const workSection = document.querySelector(".work-section") as HTMLElement | null;
    const workContainer = document.querySelector(".work-container") as HTMLElement | null;
    const workFlex = document.querySelector(".work-flex") as HTMLElement | null;

    if (!workSection || !workContainer || !workFlex) return;

    const getTranslateX = () => {
      return Math.max(0, workFlex.scrollWidth - workContainer.clientWidth);
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      const tween = gsap.to(workFlex, {
        x: () => -getTranslateX(),
        ease: "none",
        scrollTrigger: {
          trigger: workSection,
          start: "top top",
          end: () => `+=${Math.max(1, getTranslateX())}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 400);

      return () => {
        window.clearTimeout(refreshTimer);
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(workFlex, { clearProps: "transform" });
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p className="work-desc">{project.description}</p>
                <div className="work-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="work-github-link"
                  >
                    View on GitHub
                  </a>
                </div>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
