// // import { ArrowUpRight, Github } from "lucide-react";
// // import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
// // const projects = [
// //   {
// //     title: "Fintech Dashboard",
// //     description:
// //       "A comprehensive financial analytics platform with real-time data visualization, portfolio management, and AI-powered insights.",
// //     image: "/projects/project1.png",
// //     tags: ["React", "Typescript", "NodeJS"],
// //     link: "#",
// //     github: "#",
// //   },
// //   {
// //     title: "E-Commerce Platform",
// //     description:
// //       "A full-featured e-commerce solution with inventory management, payment processing, and analytics dashboard.",
// //     image: "/projects/project2.png",
// //     tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
// //     link: "#",
// //     github: "#",
// //   },
// //   {
// //     title: "AI Writing Assistant",
// //     description:
// //       "An intelligent writing tool powered by GPT-4, helping users create better content faster.",
// //     image: "/projects/project3.png",
// //     tags: ["React", "OpenAI", "Python", "FastAPI"],
// //     link: "#",
// //     github: "#",
// //   },
// //   {
// //     title: "Project Management Tool",
// //     description:
// //       "A collaborative workspace for teams with real-time updates, task tracking, and integrations.",
// //     image: "/projects/project4.png",
// //     tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
// //     link: "#",
// //     github: "#",
// //   },
// // ];

// // export const Projects = () => {
// //   return (
// //     <section id="projects" className="py-32 relative overflow-hidden">
// //       {/* Bg glows */}
// //       <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
// //       <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
// //       <div className="container mx-auto px-6 relative z-10">
// //         {/* Section Header */}
// //         <div className="text-center mx-auto max-w-3xl mb-16">
// //           <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
// //             Featured Work
// //           </span>
// //           <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
// //             Projects that
// //             <span className="font-serif italic font-normal text-white">
// //               {" "}
// //               make an impact.
// //             </span>
// //           </h2>
// //           <p className="text-muted-foreground animate-fade-in animation-delay-200">
// //             A selection of my recent work, from complex web applications to
// //             innovative tools that solve real-world problems.
// //           </p>
// //         </div>

// //         {/* Projects Grid */}
// //         <div className="grid md:grid-cols-2 gap-8">
// //           {projects.map((project, idx) => (
// //             <div
// //               key={idx}
// //               className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
// //               style={{ animationDelay: `${(idx + 1) * 100}ms` }}
// //             >
// //               {/* Image */}
// //               <div className="relative overflow-hidden aspect-video">
// //                 <img
// //                   src={project.image}
// //                   alt={project.title}
// //                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
// //                 />
// //                 <div
// //                   className="absolute inset-0 
// //                 bg-linear-to-t from-card via-card/50
// //                  to-transparent opacity-60"
// //                 />
// //                 {/* Overlay Links */}
// //                 <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
// //                   <a
// //                     href={project.link}
// //                     className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
// //                   >
// //                     <ArrowUpRight className="w-5 h-5" />
// //                   </a>
// //                   <a
// //                     href={project.github}
// //                     className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
// //                   >
// //                     <Github className="w-5 h-5" />
// //                   </a>
// //                 </div>
// //               </div>

// //               {/* Content */}
// //               <div className="p-6 space-y-4">
// //                 <div className="flex items-start justify-between">
// //                   <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
// //                     {project.title}
// //                   </h3>
// //                   <ArrowUpRight
// //                     className="w-5 h-5 
// //                   text-muted-foreground group-hover:text-primary
// //                    group-hover:translate-x-1 
// //                    group-hover:-translate-y-1 transition-all"
// //                   />
// //                 </div>
// //                 <p className="text-muted-foreground text-sm">
// //                   {project.description}
// //                 </p>
// //                 <div className="flex flex-wrap gap-2">
// //                   {project.tags.map((tag, tagIdx) => (
// //                     <span
// //                       key={tagIdx}
// //                       className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
// //                     >
// //                       {tag}
// //                     </span>
// //                   ))}
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* View All CTA */}
// //         <div className="text-center mt-12 animate-fade-in animation-delay-500">
// //           <AnimatedBorderButton>
// //             View All Projects
// //             <ArrowUpRight className="w-5 h-5" />
// //           </AnimatedBorderButton>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// const projects = [
//   {
//     title: "BrainLink",
//     desc: "Virtual collaboration metaverse platform.",
//     image:
//       "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
//   },
//  {
//   title: "Habit Tracker",
//   desc: "Productivity-focused habit tracking app with streaks, reminders, progress analytics, and clean UI.",
//   image:
//     "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1000",
// },
//  {
//   title: "PixelCraft",
//   desc: "Modern AI-powered image editor with filters, effects, cropping, and real-time editing tools.",
//   image:
//     "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1000",
// },
// ];

// export const Projects = () => {
//   return (

//     <section className="py-32 px-6 lg:px-16 bg-black">

//       <div className="max-w-7xl mx-auto">

//         <div className="mb-20">

//           <p className="text-teal-400 uppercase tracking-[6px] mb-4">
//             Projects
//           </p>

//           <h2 className="text-5xl font-bold">
//             Featured Work
//           </h2>

//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//           {projects.map((project, idx) => (

//             <div
//               key={idx}
//               className="
//               group
//               bg-white/5
//               border border-white/10
//               rounded-3xl
//               overflow-hidden
//               backdrop-blur-md
//               hover:border-teal-400/50
//               transition-all duration-500
//             "
//             >

//               <div className="overflow-hidden">

//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="
//                   w-full h-[240px] object-cover
//                   group-hover:scale-110
//                   transition-transform duration-700
//                 "
//                 />

//               </div>

//               <div className="p-6">

//                 <h3 className="text-2xl font-semibold mb-3">
//                   {project.title}
//                 </h3>

//                 <p className="text-zinc-400 leading-relaxed">
//                   {project.desc}
//                 </p>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>

//     </section>

//   );
// };

import "remixicon/fonts/remixicon.css";

const projects = [
  {
    title: "BrainLink",
    desc: "Virtual collaboration metaverse platform with immersive spaces and real-time interaction.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    github: "https://github.com/ayushisatpathy/BrainLink",
  },

  {
    title: "Habit Tracker",
    desc: "Productivity-focused habit tracking app with streaks, reminders, analytics, and modern UI.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1000",
    github: "https://github.com/ayushisatpathy/Habit-Tracker-App",
  },

  {
    title: "PixelCraft",
    desc: "AI-powered image editor with filters, effects, cropping, and real-time editing tools.",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1000",
    github: "https://github.com/ayushisatpathy/PixelCraft---Image-Editor-app",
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

            A collection of projects focused on frontend engineering,
            immersive UI experiences, and modern web technologies.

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
                href={project.github}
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

                    <i className="ri-github-fill text-lg"></i>

                    View on GitHub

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