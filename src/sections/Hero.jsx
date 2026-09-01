

import { useState } from "react";
import { Button } from "@/components/Button";

import "remixicon/fonts/remixicon.css";

/* SKILLS ARRAY */

// const skills = [
//   "React",
//   "JavaScript",
//   "Tailwind",
//   "Node.js",
//   "MongoDB",
//   "Express",
//   "Firebase",
//   "GitHub",
//   "Figma",
//   "TypeScript",
// ];
const skills = [
  // Frontend
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",

  // Backend
  "Node.js",
  "Express.js",
  "REST APIs",
  "Socket.IO",

  // Databases
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "Prisma",
  "MySQL",

  // Cloud & DevOps
  "Docker",
  "AWS",
  "AWS ECS",
  "AWS ECR",
  "GitHub Actions",
  "Vercel",

  // Data & AI
  "Python",
  "SQL",
  "Gemini AI",

  // Tools
  "Git",
  "GitHub",
  "Postman",
];

export const Hero = () => {

  /* SPOTLIGHT POSITION */

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  /* CONTACT TOGGLE */

  const [showContact, setShowContact] = useState(false);

  return (

    <section
      id="home"
      onMouseMove={(e) => {

        setPosition({
          x: e.clientX,
          y: e.clientY,
        });

      }}
      className="relative bg-black text-white min-h-screen overflow-hidden px-6 lg:px-16 py-20"
    >

      {/* BACKGROUND GRADIENT */}

      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black"></div>

      {/* MOUSE SPOTLIGHT */}

      <div
        className="absolute inset-0 pointer-events-none transition duration-300"
        style={{
          background: `radial-gradient(
            600px at ${position.x}px ${position.y}px,
            rgba(45,212,191,0.15),
            transparent 80%
          )`,
        }}
      ></div>

      {/* FLOATING PARTICLES */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        {[...Array(25)].map((_, i) => (

          <div
            key={i}
            className="absolute w-2 h-2 bg-teal-400 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          ></div>

        ))}

      </div>

      {/* MAIN CONTENT */}

      <div className="relative z-10 w-full max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SECTION */}

          <div className="flex flex-col gap-8 max-w-xl">

            <p className="text-teal-400 uppercase tracking-[6px] text-sm">
              Full Stack Developer
            </p>

            {/* HEADING */}

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">

              Crafting{" "}

              <span
                className="
                bg-gradient-to-r
                from-teal-400
                via-cyan-300
                to-blue-400
                bg-clip-text
                text-transparent
                animate-gradient
              "
              >
                digital
              </span>

              <br />

              experiences.

            </h1>

            {/* DESCRIPTION */}

            <p className="text-gray-400 text-lg leading-relaxed">

              Hi, I'm Ayushi Satpathy — a Full Stack Developer who builds
              scalable web applications, robust APIs, and AI-powered products
              from the frontend to cloud deployment.  

            </p>

            {/* CONTACT DETAILS */}

            {showContact && (

              <div className="flex flex-col gap-2 text-zinc-400 animate-fade-in">

                <p>
                  📧 Email:{" "}
                  <a
                    href="mailto:ayushisatpathy2004@gmail.com"
                    className="hover:text-teal-400 transition-colors"
                  >
                    ayushisatpathy2004@gmail.com
                  </a>
                </p>

                <p>
                  📱 Phone:{" "}
                  <a
                    href="tel:+919870583055"
                    className="hover:text-teal-400 transition-colors"
                  >
                    +91-9870583055
                  </a>
                </p>

              </div>

            )}

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-4">

              <Button
                onClick={() => {
                  setShowContact(!showContact);
                }}
              >
                Contact Me
              </Button>

              <a
                href="/resume.pdf"
                download
                className="
                px-6 py-3
                border border-zinc-700
                rounded-full
                hover:border-teal-400
                hover:text-teal-400
                transition-all duration-300
              "
              >
                Download CV
              </a>

            </div>

            {/* SOCIALS */}

            <div className="flex gap-4">

              {/* GITHUB */}

              <a
                href="https://github.com/ayushisatpathy"
                target="_blank"
                rel="noopener noreferrer"
                className="
                p-3
                border border-zinc-700
                rounded-full
                hover:border-teal-400
                hover:text-teal-400
                transition-all duration-300
              "
              >
                <i className="ri-github-fill text-xl"></i>
              </a>

              {/* LINKEDIN */}

              <a
                href="https://www.linkedin.com/in/ayushi-satpathy-0389b0305"
                target="_blank"
                rel="noopener noreferrer"
                className="
                p-3
                border border-zinc-700
                rounded-full
                hover:border-teal-400
                hover:text-teal-400
                transition-all duration-300
              "
              >
                <i className="ri-linkedin-fill text-xl"></i>
              </a>

              {/* TWITTER/X */}

              <a
                href="https://x.com/SatpathyAyushi"
                target="_blank"
                rel="noopener noreferrer"
                className="
                p-3
                border border-zinc-700
                rounded-full
                hover:border-teal-400
                hover:text-teal-400
                transition-all duration-300
              "
              >
                <i className="ri-twitter-x-fill text-xl"></i>
              </a>

            </div>

          </div>

          {/* RIGHT SECTION */}

          <div className="relative flex justify-center lg:justify-end">

            {/* IMAGE GLOW */}

            <div
              className="
              absolute inset-0
              bg-teal-400/20
              blur-3xl
              rounded-full
            "
            ></div>

            {/* IMAGE CARD */}

            <div
              className="
              relative
              w-[320px] md:w-[380px]
              rounded-3xl
              overflow-hidden
              border border-white/10
              bg-white/5
              backdrop-blur-md
              animate-float
            "
            >

              <img
                src="/profile.jpg"
                alt="Ayushi Satpathy"
                className="w-full h-[500px] object-cover"
              />

              {/* GLASS INFO CARD */}

              <div
                className="
                absolute bottom-4 left-4 right-4
                bg-black/30
                backdrop-blur-md
                border border-white/10
                rounded-2xl
                p-4
              "
              >

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="text-lg font-semibold">
                      Ayushi Satpathy
                    </h3>

                    <p className="text-sm text-gray-300">
                      Full Stack Developer
                    </p>

                  </div>

                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

     {/* TECHNOLOGIES SECTION */}

<div className="relative z-10 mt-24 text-center">

  <p className="text-xs uppercase tracking-[4px] text-zinc-500 mb-8">
    Technologies I Work With
  </p>

  {/* MOVING SKILLS */}

  <div className="overflow-hidden">

    <div className="flex gap-16 animate-marquee whitespace-nowrap">

      {[...skills, ...skills].map((skill, idx) => (

        <span
          key={idx}
          className="
            text-lg
            text-zinc-500
            hover:text-teal-400
            transition-colors
            duration-300
          "
        >
          {skill}
        </span>

      ))}

    </div>

  </div>

  {/* SCROLL INDICATOR */}

  <div className="mt-10 flex flex-col items-center text-zinc-600">

    <span className="text-[10px] uppercase tracking-[4px]">
      Scroll
    </span>

    <i className="ri-arrow-down-s-line text-2xl animate-bounce"></i>

  </div>

</div>

      </div>

    </section>

  );
};