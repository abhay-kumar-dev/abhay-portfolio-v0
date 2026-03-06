"use client";

import { useInView } from "@/hooks/useInView";
import { GraduationCap, School, BookOpen } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Indian Institute of Information Technology Kalyani",
    location: "Kalyani, West Bengal",
    period: "2023 - Present",
    icon: GraduationCap,
    current: true,
    description:
      "Pursuing undergraduate degree with focus on software development, algorithms, and app development.",
  },
  {
    degree: "Higher Secondary Education (Class 12)",
    institution: "Hellens School",
    location: "Sitamarhi, Bihar",
    period: "Completed",
    icon: School,
    current: false,
    description:
      "Completed higher secondary education with focus on Science stream.",
  },
  {
    degree: "Secondary Education (Class 10)",
    institution: "DAV Public School",
    location: "Sitamarhi, Bihar",
    period: "Completed",
    icon: BookOpen,
    current: false,
    description:
      "Completed secondary education with strong foundation in Mathematics and Science.",
  },
];

export function Education() {
  const { ref, isInView } = useInView();

  return (
    <section id="education" className="py-16 sm:py-24 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-16 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium mb-3 sm:mb-4">
            My Journey
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Education &
            <span className="text-gradient"> Background</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          {education.map((item, index) => (
            <div
              key={item.degree}
              className={`relative mb-8 sm:mb-12 last:mb-0 ${
                isInView
                  ? `animate-fade-in-up stagger-${index + 1}`
                  : "opacity-0"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-4 sm:left-8 md:left-1/2 w-3 h-3 sm:w-4 sm:h-4 -translate-x-1/2 rounded-full ${
                  item.current
                    ? "bg-primary animate-pulse-glow"
                    : "bg-secondary border-2 border-primary/50"
                }`}
              />

              {/* Content card */}
              <div
                className={`ml-10 sm:ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
              >
                <div className="glass p-4 sm:p-6 rounded-xl sm:rounded-2xl hover-lift">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${
                        item.current
                          ? "bg-primary/20"
                          : "bg-secondary"
                      }`}
                    >
                      <item.icon
                        className={`${
                          item.current ? "text-primary" : "text-muted-foreground"
                        }`}
                        size={20}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
                        {item.current && (
                          <span className="px-1.5 sm:px-2 py-0.5 bg-primary/20 text-primary text-[10px] sm:text-xs rounded-full">
                            Current
                          </span>
                        )}
                        <span className="text-muted-foreground text-[10px] sm:text-sm">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="text-foreground font-semibold mb-1 text-sm sm:text-base leading-tight">
                        {item.degree}
                      </h3>
                      <p className="text-primary text-xs sm:text-sm mb-1 truncate">
                        {item.institution}
                      </p>
                      <p className="text-muted-foreground text-xs sm:text-sm mb-2">
                        {item.location}
                      </p>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed hidden sm:block">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
