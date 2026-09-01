

// import { Navbar } from "./layout/Navbar";

// import { Hero } from "./sections/Hero";
// import { About } from "./sections/About";
// import { Projects } from "./sections/Projects";
// import { Contact } from "./sections/Contact";


// import { Footer } from "./layout/footer";

// function App() {

//   return (

//     <div className="bg-black text-white overflow-x-hidden">

//       {/* NAVBAR */}

//       <Navbar />

//       {/* HERO */}

//       <Hero />

//       {/* ABOUT */}

//       <About />

//       {/* PROJECTS */}

//       <Projects />

//       {/* CONTACT */}

//       <Contact />

//       {/* FOOTER */}

//       <Footer />

//     </div>

//   );

// }

// export default App;

import { Navbar } from "./layout/Navbar";

import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";

import { Footer } from "./layout/footer";

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* ABOUT */}
      <About />

      {/* EXPERIENCE */}
      <Experience />

      {/* PROJECTS */}
      <Projects />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default App;