"use client";

import { useInView } from "@/hooks/useInView";
import { Code, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Clean Code",
    description: "Writing maintainable and efficient code",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Breaking down complex challenges",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description: "Quickly adapting to new technologies",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborating effectively with others",
  },
];

export function About() {
  const { ref, isInView } = useInView();

  return (
    <section id="about" className="py-16 sm:py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-16 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium mb-3 sm:mb-4">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance">
            Passionate About
            <span className="text-gradient"> Technology</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Description */}
          <div
            className={`space-y-4 sm:space-y-6 ${
              isInView ? "animate-fade-in-left stagger-2" : "opacity-0"
            }`}
          >
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              I am a Computer Science undergraduate at the{" "}
              <span className="text-primary font-medium">
                Indian Institute of Information Technology Kalyani
              </span>
              , currently pursuing a B.Tech in Computer Science and Engineering.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              I am passionate about app development and building technology that
              solves real-world problems. My journey in tech started with
              curiosity and has evolved into a dedicated pursuit of creating
              impactful solutions.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              When {"I'm"} not coding, you can find me exploring new technologies,
              contributing to open-source projects, or learning about the latest
              trends in software development.
            </p>

            {/* Languages */}
            <div className="pt-2 sm:pt-4">
              <h3 className="text-foreground font-medium mb-2 sm:mb-3 text-sm sm:text-base">Languages</h3>
              <div className="flex gap-2 sm:gap-3">
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 glass rounded-full text-xs sm:text-sm text-muted-foreground">
                  Hindi
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 glass rounded-full text-xs sm:text-sm text-muted-foreground">
                  English
                </span>
              </div>
            </div>
          </div>

          {/* Right - Highlights Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`glass p-4 sm:p-6 rounded-xl sm:rounded-2xl hover-lift group ${
                  isInView
                    ? `animate-fade-in-up stagger-${index + 2}`
                    : "opacity-0"
                }`}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={20} />
                </div>
                <h3 className="text-foreground font-semibold mb-1 sm:mb-2 text-sm sm:text-base">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
