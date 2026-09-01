// import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

// const highlights = [
//   {
//     icon: Code2,
//     title: "Clean Code",
//     description:
//       "Writing maintainable, scalable code that stands the test of time.",
//   },
//   {
//     icon: Rocket,
//     title: "Performance",
//     description:
//       "Optimizing for speed and delivering lightning-fast user experiences.",
//   },
//   {
//     icon: Users,
//     title: "Collaboration",
//     description: "Working closely with teams to bring ideas to life.",
//   },
//   {
//     icon: Lightbulb,
//     title: "Innovation",
//     description:
//       "Staying ahead with the latest technologies and best practices.",
//   },
// ];

// export const About = () => {
//   return (
//     <section id="about" className="py-32 relative overflow-hidden">
//       <div className="container mx-auto px-6 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Left Column */}
//           <div className="space-y-8">
//             <div className="animate-fade-in">
//               <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
//                 About Me
//               </span>
//             </div>

//             <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
//               Building the future,
//               <span className="font-serif italic font-normal text-white">
//                 {" "}
//                 one component at a time.
//               </span>
//             </h2>

//             <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
//               <p>
//                 I'm a passionate software engineer with over 5 years of
//                 experience crafting digital products that make a difference. My
//                 journey started with a curiosity for how things work on the web,
//                 and it has evolved into a deep expertise in modern frontend
//                 technologies.
//               </p>
//               <p>
//                 I specialize in React, Next.js, and TypeScript, building
//                 everything from sleek landing pages to complex enterprise
//                 applications. My approach combines technical excellence with a
//                 keen eye for design and user experience.
//               </p>
//               <p>
//                 When I'm not coding, you'll find me exploring new technologies,
//                 contributing to open-source projects, or sharing knowledge with
//                 the developer community.
//               </p>
//             </div>

//             <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
//               <p className="text-lg font-medium italic text-foreground">
//                 "My mission is to create digital experiences that are not just
//                 functional, but truly delightful — products that users love to
//                 use and developers love to maintain."
//               </p>
//             </div>
//           </div>

//           {/* Right Column - Hilights */}
//           <div className="grid sm:grid-cols-2 gap-6">
//             {highlights.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="glass p-6 rounded-2xl animate-fade-in"
//                 style={{ animationDelay: `${(idx + 1) * 100}ms` }}
//               >
//                 <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
//                   <item.icon className="w-6 h-6 text-primary" />
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
//                 <p className="text-sm text-muted-foreground">
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export const About = () => {
//   return (

//     <section  id = "about"className="py-32 px-6 lg:px-16 bg-zinc-950">

//       <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

//         {/* LEFT */}

//         <div>

//           <p className="text-teal-400 uppercase tracking-[6px] mb-4">
//             About Me
//           </p>

//           <h2 className="text-4xl md:text-5xl font-bold mb-8">
//             Building modern digital experiences.
//           </h2>

//           <p className="text-zinc-400 text-lg leading-relaxed mb-6">

//             I'm a frontend developer passionate about creating
//             immersive, performant, and visually engaging websites
//             using React, Tailwind CSS, and modern technologies.

//           </p>

//           <p className="text-zinc-400 text-lg leading-relaxed">

//             I enjoy turning complex problems into elegant user
//             experiences with smooth animations and premium UI design.

//           </p>

//         </div>

//         {/* RIGHT */}

//         <div className="grid grid-cols-2 gap-6">

//           <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
//             <h3 className="text-5xl font-bold text-teal-400 mb-2">
//               2+
//             </h3>
//             <p className="text-zinc-400">
//               Years Experience
//             </p>
//           </div>

//           <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
//             <h3 className="text-5xl font-bold text-teal-400 mb-2">
//               20+
//             </h3>
//             <p className="text-zinc-400">
//               Projects Built
//             </p>
//           </div>

//           <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
//             <h3 className="text-5xl font-bold text-teal-400 mb-2">
//               10+
//             </h3>
//             <p className="text-zinc-400">
//               Technologies
//             </p>
//           </div>

//           <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
//             <h3 className="text-5xl font-bold text-teal-400 mb-2">
//               100%
//             </h3>
//             <p className="text-zinc-400">
//               Passion Driven
//             </p>
//           </div>

//         </div>

//       </div>

//     </section>

//   );
// };

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-16 bg-zinc-950">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <div>

          <p className="text-teal-400 uppercase tracking-[6px] mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Building products from idea to deployment.
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed mb-6">
            I'm a full-stack developer who enjoys turning ideas and
            complex problems into reliable, scalable web applications.
            I work across the entire stack — from responsive interfaces
            and REST APIs to databases, authentication, real-time
            communication, and cloud deployment.
          </p>

          <p className="text-zinc-400 text-lg leading-relaxed">
            I enjoy exploring new technologies, solving challenging
            problems, and building products that are not only visually
            polished but also secure, performant, and production-ready.
          </p>

        </div>

        {/* RIGHT */}
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-5xl font-bold text-teal-400 mb-2">
              3+
            </h3>
            <p className="text-zinc-400">
              Full-Stack Projects
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-5xl font-bold text-teal-400 mb-2">
              110+
            </h3>
            <p className="text-zinc-400">
              DSA Problems Solved
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-5xl font-bold text-teal-400 mb-2">
              9.3
            </h3>
            <p className="text-zinc-400">
              CGPA / 10
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-5xl font-bold text-teal-400 mb-2">
              2nd
            </h3>
            <p className="text-zinc-400">
              Projectathon 2.0
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};