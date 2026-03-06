"use client";

import { useInView } from "@/hooks/useInView";

const skills = [
  {
    name: "C",
    level: 99,
    category: "Languages",
    icon: "C",
  },
  {
    name: "C++",
    level: 99,
    category: "Languages",
    icon: "C++",
  },
  {
    name: "Git",
    level: 75,
    category: "Tools",
    icon: "Git",
  },
  {
    name: "GitHub",
    level: 80,
    category: "Tools",
    icon: "GH",
  },
  {
    name: "VS Code",
    level: 100,
    category: "Tools",
    icon: "VS",
  },
];

export function Skills() {
  const { ref, isInView } = useInView();

  return (
    <section id="skills" className="py-16 sm:py-24 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"
            }`}
        >
          <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium mb-3 sm:mb-4">
            My Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Skills &
            <span className="text-gradient"> Technologies</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`glass p-4 sm:p-6 rounded-xl sm:rounded-2xl hover-lift group ${isInView
                ? `animate-fade-in-up stagger-${(index % 6) + 1}`
                : "opacity-0"
                }`}
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                  <span className="text-primary font-bold text-sm sm:text-lg">
                    {skill.icon}
                  </span>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-foreground font-semibold text-sm sm:text-lg">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    {skill.category}
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative">
                <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isInView ? `${skill.level}%` : "0%",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div
          className={`mt-8 sm:mt-12 text-center ${isInView ? "animate-fade-in-up stagger-6" : "opacity-0"
            }`}
        >
          <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">Also familiar with:</p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {["Problem Solving", "Data Structures", "Algorithms", "OOP", "Debugging"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 glass rounded-full text-xs sm:text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-default"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
