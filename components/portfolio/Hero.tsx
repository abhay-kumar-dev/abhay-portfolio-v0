"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, MapPin, ChevronDown } from "lucide-react";

const roles = ["App Developer", "Problem Solver", "Tech Enthusiast", "CS Student"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 pb-20 md:pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 md:w-80 h-48 md:h-80 bg-primary/5 rounded-full blur-3xl animate-float stagger-3" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Content */}
        <div
          className={`space-y-4 sm:space-y-6 text-center lg:text-left ${
            isVisible ? "animate-fade-in-left" : "opacity-0"
          }`}
        >
          <div className="space-y-2">
            <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium">
              Welcome to my portfolio
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-foreground leading-tight">
              {"Hi, I'm"}
              <span className="text-gradient block">Abhay Kumar</span>
            </h1>
          </div>

          <div className="h-7 sm:h-8 overflow-hidden">
            <p
              key={roleIndex}
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground animate-fade-in-up"
            >
              {roles[roleIndex]}
            </p>
          </div>

          <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 text-sm sm:text-base md:text-lg">
            Computer Science undergraduate at{" "}
            <span className="text-primary font-medium">IIIT Kalyani</span>,
            passionate about building technology that solves real-world problems.
          </p>

          <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground text-sm sm:text-base">
            <MapPin size={16} className="text-primary shrink-0" />
            <span>Kalyani, Nadia, India</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
            <a
              href="https://github.com/abhay-kumar-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={18} className="sm:hidden" />
              <Github size={22} className="hidden sm:block" />
            </a>
            <a
              href="https://www.linkedin.com/in/abhay-kumar-037699380"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} className="sm:hidden" />
              <Linkedin size={22} className="hidden sm:block" />
            </a>
            <a
              href="mailto:kumarabhay2u@gmail.com"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={18} className="sm:hidden" />
              <Mail size={22} className="hidden sm:block" />
            </a>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-sm sm:text-base hover:scale-105 transition-all duration-300 animate-pulse-glow mt-2 sm:mt-4"
            >
              {"Let's Connect"}
            </a>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div
          className={`flex justify-center ${
            isVisible ? "animate-fade-in-right stagger-2" : "opacity-0"
          }`}
        >
          <div className="relative">
            {/* Decorative rings */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse scale-110" />
            <div className="absolute inset-0 rounded-full border border-primary/10 animate-pulse scale-125 stagger-2" />
            
            {/* Main image container */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 animate-float">
              <Image
                src="/images/profile.jpeg"
                alt="Abhay Kumar - Computer Science Student"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-3 sm:-bottom-4 left-1/2 -translate-x-1/2 glass px-4 sm:px-6 py-2 sm:py-3 rounded-full">
              <p className="text-xs sm:text-sm font-medium text-foreground whitespace-nowrap">
                B.Tech CSE @ IIIT Kalyani
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll to about section"
      >
        <ChevronDown size={28} className="sm:hidden" />
        <ChevronDown size={32} className="hidden sm:block" />
      </a>
    </section>
  );
}
