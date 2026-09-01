

import "remixicon/fonts/remixicon.css";

const projects = [
  {
    title: "ResumeIQ",
    desc: "AI-powered full-stack resume platform for resume analysis, skill-gap detection, interview preparation, and ATS-optimized resume generation.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000",
    github: "https://github.com/ayushisatpathy/ResumeIQ",
    live: "https://ai-interview-platform-lilac-ten.vercel.app/",
  },

  {
    title: "Collaborative Code Editor",
    desc: "Real-time collaborative code editor enabling multiple users to edit and synchronize code using WebSocket communication.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1000",
    github: "https://github.com/ayushisatpathy",
    live: "http://docker-aws-yt-alb-263181580.ap-northeast-1.elb.amazonaws.com/",
  },

  {
    title: "Prept",
    desc: "AI-powered interview platform with interviewer discovery, subscriptions, credit-based bookings, real-time interviews, and automated AI feedback.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000",
    github: "https://github.com/ayushisatpathy",
    live: "https://ai-interview-market-platform-bw1lpcqxt-ayushisatpathys-projects.vercel.app/",
  },

  {
    title: "BrainLink",
    desc: "Virtual collaboration metaverse platform with immersive spaces and real-time interaction.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    github: "https://github.com/ayushisatpathy/BrainLink",
  },

  {
    title: "Habit Tracker",
    desc: "Productivity-focused habit tracking app with streaks, reminders, analytics, and a modern responsive interface.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1000",
    github: "https://github.com/ayushisatpathy/Habit-Tracker-App",
  },

  {
    title: "PixelCraft",
    desc: "AI-powered image editor with filters, effects, cropping, and real-time editing tools.",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1000",
    github:
      "https://github.com/ayushisatpathy/PixelCraft---Image-Editor-app",
  },
];

export const Projects = () => {
  return (

    <section
      id="projects"
      className="relative py-32 px-6 lg:px-16 bg-black overflow-hidden"
    >

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* SECTION HEADER */}

        <div className="text-center mb-20">

          <p className="text-teal-400 uppercase tracking-[6px] mb-4">
            Projects
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">

            Featured{" "}

            <span
              className="
              bg-gradient-to-r
              from-teal-400
              via-cyan-300
              to-blue-400
              bg-clip-text
              text-transparent
            "
            >
              Work
            </span>

          </h2>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">

            A collection of projects showcasing full-stack engineering,
AI-powered applications, cloud deployment, and modern web technologies.

          </p>

        </div>

        {/* PROJECT GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, idx) => (

            <div
              key={idx}
              className="
              group
              bg-white/5
              border border-white/10
              rounded-3xl
              overflow-hidden
              backdrop-blur-md
              hover:border-teal-400/50
              hover:-translate-y-2
              transition-all duration-500
            "
            >

            {/* CLICKABLE IMAGE */}

<a
  href={project.live || project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="relative overflow-hidden block"
>

  <img
    src={project.image}
    alt={project.title}
    className="
      w-full h-[240px] object-cover
      group-hover:scale-110
      transition-transform duration-700
    "
  />

  {/* IMAGE OVERLAY */}

  <div
    className="
      absolute inset-0
      bg-gradient-to-t
      from-black/80
      via-black/20
      to-transparent
    "
  ></div>

  {/* HOVER CONTENT */}

  <div
    className="
      absolute inset-0
      flex items-center justify-center
      opacity-0 group-hover:opacity-100
      transition-opacity duration-300
    "
  >

    <div
      className="
        px-5 py-3
        rounded-full
        bg-black/60
        backdrop-blur-md
        border border-white/10
        text-white
        font-medium
        flex items-center gap-2
      "
    >

      {project.live ? (
        <>
          <i className="ri-external-link-line text-lg"></i>
          View Live Demo
        </>
      ) : (
        <>
          <i className="ri-github-fill text-lg"></i>
          View on GitHub
        </>
      )}

    </div>

  </div>

</a>

           

              {/* CONTENT */}

              <div className="p-6">

                <h3
                  className="
                  text-2xl font-semibold mb-4
                  group-hover:text-teal-400
                  transition-colors duration-300
                "
                >
                  {project.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {project.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
};