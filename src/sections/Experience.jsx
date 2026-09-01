const experiences = [
  {
    period: "May 2025 — Aug 2025",
    role: "Frontend Developer Intern",
    company: "Nktronics",
    description:
      "Developed responsive and interactive web interfaces using HTML, CSS, JavaScript, and React.js. Built reusable components, integrated REST APIs, and collaborated on feature development, debugging, and application improvements.",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    current: false,
  },
  {
    period: "2025",
    role: "Salesforce Fundamentals Trainee",
    company: "Salesforce Training",
    description:
      "Completed hands-on training in Salesforce CRM, covering Sales and Service Cloud, Flow Builder, reports and dashboards, CRM customization, and Apex fundamentals.",
    technologies: [
      "Sales Cloud",
      "Service Cloud",
      "Flow Builder",
      "Reports & Dashboards",
      "Apex",
    ],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">

      <div
        className="absolute top-1/2 left-1/4 w-96 h-96
        bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}

        <div className="max-w-3xl mb-16">

          <span
            className="text-secondary-foreground text-sm
            font-medium tracking-wider uppercase"
          >
            Experience
          </span>

          <h2
            className="text-4xl md:text-5xl font-bold
            mt-4 mb-6 text-secondary-foreground"
          >
            Where I've{" "}
            <span className="font-serif italic font-normal text-white">
              learned & built.
            </span>
          </h2>

          <p className="text-muted-foreground">
            From building production-ready web interfaces to exploring CRM
            platforms, each experience has strengthened my ability to learn,
            solve problems, and build practical solutions.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative">

          {/* Timeline Line */}

          <div
            className="
            absolute left-0 md:left-1/2
            top-0 bottom-0 w-0.5
            bg-gradient-to-b
            from-primary/70
            via-primary/30
            to-transparent
            md:-translate-x-1/2
            shadow-[0_0_25px_rgba(32,178,166,0.8)]
            "
          />

          {/* Experience Items */}

          <div className="space-y-12">

            {experiences.map((exp, idx) => (

              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8"
              >

                {/* Timeline Dot */}

                <div
                  className="
                  absolute left-0 md:left-1/2
                  top-0 w-3 h-3
                  bg-primary rounded-full
                  -translate-x-1/2
                  ring-4 ring-background
                  z-10
                  "
                />

                {/* Content */}

                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >

                  <div
                    className="
                    glass p-6 rounded-2xl
                    border border-primary/30
                    hover:border-primary/50
                    transition-all duration-500
                    "
                  >

                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>

                    <h3 className="text-xl font-semibold mt-2">
                      {exp.role}
                    </h3>

                    <p className="text-muted-foreground">
                      {exp.company}
                    </p>

                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >

                      {exp.technologies.map((tech, techIdx) => (

                        <span
                          key={techIdx}
                          className="
                          px-3 py-1
                          bg-surface
                          text-xs
                          rounded-full
                          text-muted-foreground
                          "
                        >
                          {tech}
                        </span>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};