// import { Github, Linkedin, Twitter, Heart } from "lucide-react";

// const socialLinks = [
//   { icon: Github, href: "#", label: "GitHub" },
//   { icon: Linkedin, href: "#", label: "LinkedIn" },
//   { icon: Twitter, href: "#", label: "Twitter" },
// ];

// const footerLinks = [
//   { href: "#about", label: "About" },
//   { href: "#projects", label: "Projects" },
//   { href: "#experience", label: "Experience" },
//   { href: "#contact", label: "Contact" },
// ];

// export const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="py-12 border-t border-border">
//       <div className="container mx-auto px-6">
//         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//           {/* Logo & Copyright */}
//           <div className="text-center md:text-left">
//             <a href="#" className="text-xl font-bold tracking-tight">
//               PM<span className="text-primary">.</span>
//             </a>
//             <p className="text-sm text-muted-foreground mt-2">
//               © {currentYear} Pedro Machado. All rights reserved.
//             </p>
//           </div>

//           {/* Links */}
//           <nav className="flex flex-wrap justify-center gap-6">
//             {footerLinks.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 className="text-sm text-muted-foreground hover:text-foreground transition-colors"
//               >
//                 {link.label}
//               </a>
//             ))}
//           </nav>

//           {/* Social Links */}
//           <div className="flex items-center gap-4">
//             {socialLinks.map((social) => (
//               <a
//                 key={social.label}
//                 href={social.href}
//                 aria-label={social.label}
//                 className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
//               >
//                 <social.icon className="w-5 h-5" />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

import "remixicon/fonts/remixicon.css";

const socialLinks = [
  {
    icon: "ri-github-fill",
    href: "https://github.com/ayushisatpathy",
    label: "GitHub",
  },

  {
    icon: "ri-linkedin-fill",
    href: "https://www.linkedin.com/in/ayushi-satpathy-0389b0305",
    label: "LinkedIn",
  },

  {
    icon: "ri-twitter-x-fill",
    href: "https://x.com/SatpathyAyushi",
    label: "Twitter",
  },
];

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const footer = () => {

  const currentYear = new Date().getFullYear();

  return (

    <footer
      className="
      relative
      py-16 px-6 lg:px-16
      bg-black
      border-t border-white/10
      overflow-hidden
    "
    >

      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-teal-500/10 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

          {/* LEFT */}

          <div className="text-center lg:text-left">

            <a
              href="#home"
              className="
              text-3xl font-bold tracking-tight
              hover:text-teal-400
              transition-colors duration-300
            "
            >

              Ayushi
              <span className="text-teal-400">.</span>

            </a>

            <p className="text-zinc-500 mt-4 max-w-md leading-relaxed">

              Full Stack developer focused on building immersive,
              modern, and high-performance web experiences.

            </p>

          </div>

          {/* CENTER LINKS */}

          <nav className="flex flex-wrap justify-center gap-6">

            {footerLinks.map((link, index) => (

              <a
                key={index}
                href={link.href}
                className="
                text-zinc-400
                hover:text-teal-400
                transition-colors duration-300
              "
              >

                {link.label}

              </a>

            ))}

          </nav>

          {/* RIGHT SOCIALS */}

          <div className="flex items-center gap-4">

            {socialLinks.map((social, index) => (

              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="
                w-12 h-12
                rounded-full
                border border-white/10
                bg-white/5
                backdrop-blur-md
                flex items-center justify-center
                hover:border-teal-400
                hover:text-teal-400
                hover:-translate-y-1
                transition-all duration-300
              "
              >

                <i className={`${social.icon} text-xl`}></i>

              </a>

            ))}

          </div>

        </div>

        {/* BOTTOM */}

        <div
          className="
          mt-12 pt-8
          border-t border-white/10
          flex flex-col md:flex-row
          items-center justify-between
          gap-4
          text-sm text-zinc-500
        "
        >

          <p>
            © {currentYear} Ayushi Satpathy. All rights reserved.
          </p>

          <p className="flex items-center gap-2">

            Built with

            <span className="text-red-500">♥</span>

            using React & Tailwind CSS

          </p>

        </div>

      </div>

    </footer>

  );
};