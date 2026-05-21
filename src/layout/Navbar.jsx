// import { Button } from "@/components/Button";
// import { Menu, X } from "lucide-react";
// import { useEffect, useState } from "react";

// const navLinks = [
//   { href: "#about", label: "About" },
//   { href: "#projects", label: "Projects" },
//   { href: "#experience", label: "Experience" },
//   { href: "#testimonials", label: "Testimonials" },
// ];

// export const Navbar = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
//         isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
//       }  z-50`}
//     >
//       <nav className="container mx-auto px-6 flex items-center justify-between">
//         <a
//           href="#"
//           className="text-xl font-bold tracking-tight hover:text-primary"
//         >
//           PM<span className="text-primary">.</span>
//         </a>

//         {/* Desktop Nav */}
//         <div className="hidden md:flex items-center gap-1">
//           <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
//             {navLinks.map((link, index) => (
//               <a
//                 href={link.href}
//                 key={index}
//                 className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
//               >
//                 {link.label}
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* CTA Button */}
//         <div className="hidden md:block">
//           <Button size="sm">Contact Me</Button>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden p-2 text-foreground cursor-pointer"
//           onClick={() => setIsMobileMenuOpen((prev) => !prev)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </nav>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden glass-strong animate-fade-in">
//           <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
//             {navLinks.map((link, index) => (
//               <a
//                 href={link.href}
//                 key={index}
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className="text-lg text-muted-foreground hover:text-foreground py-2"
//               >
//                 {link.label}
//               </a>
//             ))}

//             <Button onClick={() => setIsMobileMenuOpen(false)}>
//               Contact Me
//             </Button>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import "remixicon/fonts/remixicon.css";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${isScrolled
          ? "bg-black/40 backdrop-blur-xl border-b border-white/10 py-4"
          : "bg-transparent py-6"
        }
      `}
    >

      <nav className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">

        {/* LOGO */}

        <a
          href="#home"
          className="
          text-2xl font-bold tracking-tight
          hover:text-teal-400
          transition-colors duration-300
        "
        >

          Ayushi
          <span className="text-teal-400">.</span>

        </a>

        {/* DESKTOP NAV */}

        <div className="hidden md:flex items-center gap-2">

          <div
            className="
            bg-white/5
            border border-white/10
            backdrop-blur-md
            rounded-full
            px-2 py-2
            flex items-center gap-1
          "
          >

            {navLinks.map((link, index) => (

              <a
                key={index}
                href={link.href}
                className="
                px-5 py-2
                rounded-full
                text-sm
                text-zinc-400
                hover:text-white
                hover:bg-white/10
                transition-all duration-300
              "
              >
                {link.label}
              </a>

            ))}

          </div>

        </div>

        {/* CTA BUTTON */}

        <div className="hidden md:block">

          <Button
            onClick={() => {
              window.location.href = "#contact";
            }}
          >
            Let's Talk
          </Button>

        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="
          md:hidden
          text-white
          text-3xl
        "
        >

          {isMobileMenuOpen ? (
            <i className="ri-close-line"></i>
          ) : (
            <i className="ri-menu-3-line"></i>
          )}

        </button>

      </nav>

      {/* MOBILE MENU */}

      {isMobileMenuOpen && (

        <div
          className="
          md:hidden
          mt-4 mx-6
          bg-black/70
          backdrop-blur-xl
          border border-white/10
          rounded-3xl
          p-6
          animate-fade-in
        "
        >

          <div className="flex flex-col gap-4">

            {navLinks.map((link, index) => (

              <a
                key={index}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="
                text-zinc-300
                hover:text-teal-400
                transition-colors duration-300
                text-lg
              "
              >
                {link.label}
              </a>

            ))}

            {/* MOBILE BUTTON */}

            <Button
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.location.href = "#contact";
              }}
            >
              Let's Talk
            </Button>

          </div>

        </div>

      )}

    </header>

  );
};