"use client";

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { gsap } from "@/lib/gsap-config";
import { personalInfo, resumeHref } from "@/lib/constants";

const heroRole = "Full-Stack, Backend & Applied AI Engineer";
const heroLead =
  "I build full-stack products, backend systems, applied AI, and automation that turn business requirements into practical software.";
const heroTags = ["Full-Stack Products", "Backend Systems", "Applied AI", "Automation"];
const heroStats = [
  { value: "05", label: "Highlighted Projects" },
  { value: "02", label: "Internships" },
  { value: "02", label: "Awards" },
];
const currentlyBuilding = "Full-stack products & AI workflows";
const heroTagline = "Building things that matter.";
function HeroArc() {
  return (
    <svg className="hero-arc" viewBox="0 0 200 64" aria-hidden="true">
      <path id="heroArcPath" d="M6,56 C50,10 140,4 194,26" fill="none" />
      <text>
        <textPath href="#heroArcPath" startOffset="0">
          IDEAS → SYSTEMS → IMPACT
        </textPath>
      </text>
    </svg>
  );
}

export default function Hero() {
  const github = personalInfo.socials.find((item) => item.name === "GitHub")?.url ?? "#";
  const linkedin = personalInfo.socials.find((item) => item.name === "LinkedIn")?.url ?? "#";

  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const intro = document.querySelector<HTMLElement>(".intro");
    const currentLayer = document.querySelector<HTMLElement>(".intro-photo-layer-current");
    const secondaryLayer = document.querySelector<HTMLElement>(".intro-photo-layer-secondary");
    const scribble = document.querySelector<HTMLElement>(".intro-scribble");
    if (!intro || !currentLayer || !secondaryLayer || !scribble) return;

    const updatePhotoOrder = (progress: number) => {
      const currentIsFront = progress < 0.5;
      currentLayer.style.zIndex = currentIsFront ? "3" : "1";
      secondaryLayer.style.zIndex = currentIsFront ? "1" : "3";
    };

    const photoSequence = gsap.timeline({
      scrollTrigger: {
        trigger: intro,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => updatePhotoOrder(self.progress),
        onRefresh: (self) => updatePhotoOrder(self.progress),
      },
    });
    photoSequence
      .to(currentLayer, { x: -20, y: -8, rotation: -5, duration: 0.5, ease: "none" }, 0)
      .to(secondaryLayer, { x: 52, y: 10, rotation: 8, duration: 0.5, ease: "none" }, 0)
      .to(currentLayer, { x: 48, y: 12, rotation: 5, duration: 0.5, ease: "none" }, 0.5)
      .to(secondaryLayer, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "none" }, 0.5);

    gsap.to(scribble, {
      y: -64,
      ease: "none",
      scrollTrigger: {
        trigger: intro,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="intro">
      <div className="intro-grid">
        <div className="intro-copy">
          <p className="intro-eyebrow">01 / Introduction</p>
          <h1 className="intro-name">
            <span>Dipanshu</span>
            <span>Choudhary</span>
          </h1>
          <p className="intro-role">{heroRole}</p>
          <p className="intro-summary">{heroLead}</p>
          <p className="intro-tags">{heroTags.join("  ·  ")}</p>
          <div className="intro-actions">
            <button type="button" className="intro-cta" onClick={scrollToProjects}>
              View systems ↓
            </button>
            <a
              className="intro-link"
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume ↗
            </a>
            <a className="intro-link" href={github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a className="intro-link" href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="intro-portrait">
          <div className="intro-portrait-meta">
            <p className="intro-photo-role">
              <span>Software Engineer</span>
              <span>{personalInfo.location}</span>
            </p>
            <HeroArc />
          </div>
          <div className="intro-stage">
            <div className="intro-scribble" aria-hidden="true" />
            <div className="intro-polaroid-back" aria-hidden="true" />
            <div className="intro-photo-stack">
              <div
                className="intro-photo-layer intro-photo-layer-secondary"
                aria-hidden="true"
              >
                <div className="intro-polaroid intro-polaroid-secondary">
                  <div className="intro-polaroid-photo">
                    <Image
                      src="/images/hero-google-visit.png"
                      alt=""
                      width={570}
                      height={753}
                      sizes="(max-width: 760px) 280px, 420px"
                    />
                  </div>
                </div>
              </div>
              <div className="intro-photo-layer intro-photo-layer-current">
                <div className="intro-polaroid intro-polaroid-current">
                  <div className="intro-polaroid-photo">
                    <Image
                      src="/portrait.jpg"
                      alt="Dipanshu Choudhary"
                      width={1024}
                      height={1536}
                      sizes="(max-width: 760px) 280px, 420px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="intro-stats">
          <div>
            <p className="intro-building">Working across</p>
            <p className="intro-building-value">{currentlyBuilding}</p>
          </div>
          {heroStats.map((stat) => (
            <div className="intro-stat" key={stat.label}>
              <p className="intro-stat-value">{stat.value}</p>
              <p className="intro-stat-label">{stat.label}</p>
            </div>
          ))}
          <p className="intro-signature" aria-hidden="true">
            <span>Dipanshu</span>
            <span>Choudhary</span>
          </p>
        </aside>

        <div className="intro-foot">
          <button type="button" className="intro-scroll" onClick={scrollToProjects}>
            <span aria-hidden="true" /> Scroll to explore
          </button>
          <p className="intro-tagline">{heroTagline}</p>
        </div>
      </div>
    </div>
  );
}
