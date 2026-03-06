"use client";

import { useInView } from "@/hooks/useInView";
import { ExternalLink, Github, Code2 } from "lucide-react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing my skills, projects, and professional journey. Built with attention to detail and smooth animations.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    image: "/images/portfolio-project.svg",
    github: "https://github.com/abhay-kumar-dev",
    featured: true,
  },
  {
    title: "Calculator Application",
    description:
      "A fully functional calculator built using C and C++ with support for basic arithmetic operations and a clean console interface.",
    tags: ["C", "C++", "Algorithms", "Console App"],
    image: "/images/calculator-project.svg",

    featured: true,
  },
  {
    title: "Block Game",
    description:
      "An engaging block-based puzzle game developed in C and C++. Features smooth gameplay mechanics and score tracking.",
    tags: ["C", "C++", "Game Logic", "Graphics"],
    image: "/images/game-project.svg",
    github: "https://github.com/abhay-kumar-dev",
    featured: true,
  },
];

export function Projects() {
  const { ref, isInView } = useInView();

  return (
    <section id="projects" className="py-16 sm:py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"
            }`}
        >
          <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium mb-3 sm:mb-4">
            My Work
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Featured
            <span className="text-gradient"> Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`glass rounded-xl sm:rounded-2xl overflow-hidden hover-lift group ${isInView
                ? `animate-fade-in-up stagger-${index + 1}`
                : "opacity-0"
                }`}
            >
              {/* Project Image Placeholder */}
              <div className="h-36 sm:h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
                <Code2
                  size={48}
                  className="text-primary/30 group-hover:scale-110 transition-transform duration-500 sm:hidden"
                />
                <Code2
                  size={64}
                  className="text-primary/30 group-hover:scale-110 transition-transform duration-500 hidden sm:block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />

                {/* Floating decorations */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-14 h-14 sm:w-20 sm:h-20 border border-primary/20 rounded-lg rotate-12 group-hover:rotate-45 transition-transform duration-500" />
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-12 h-12 sm:w-16 sm:h-16 border border-primary/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-base sm:text-xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 sm:px-3 py-0.5 sm:py-1 bg-secondary/50 rounded-full text-[10px] sm:text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-secondary/50 rounded-full text-[10px] sm:text-xs text-muted-foreground">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    <Github size={14} className="sm:hidden" />
                    <Github size={16} className="hidden sm:block" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More Button */}
        <div
          className={`text-center mt-8 sm:mt-12 ${isInView ? "animate-fade-in-up stagger-5" : "opacity-0"
            }`}
        >
          <a
            href="https://github.com/abhay-kumar-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 glass rounded-full text-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 text-sm sm:text-base"
          >
            <Github size={18} className="sm:hidden" />
            <Github size={20} className="hidden sm:block" />
            <span>View All on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
