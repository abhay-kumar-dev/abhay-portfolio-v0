"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/abhay-kumar-dev",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/abhay-kumar-037699380",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:kumarabhay2u@gmail.com",
    label: "Email",
  },
];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-12 border-t border-border relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          {/* Logo & Tagline */}
          <div className="text-center">
            <a
              href="#"
              className="text-xl sm:text-2xl font-bold text-gradient tracking-tight"
            >
              Abhay Kumar
            </a>
            <p className="text-muted-foreground text-xs sm:text-sm mt-1">
              Building the future, one line of code at a time.
            </p>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex gap-3 sm:gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("https") ? "_blank" : undefined}
                rel={social.href.startsWith("https") ? "noopener noreferrer" : undefined}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={16} className="sm:hidden" />
                <social.icon size={18} className="hidden sm:block" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground text-xs sm:text-sm flex items-center justify-center gap-1">
            Made with <Heart size={12} className="text-primary animate-pulse sm:hidden" />
            <Heart size={14} className="text-primary animate-pulse hidden sm:block" />{" "}
            by Abhay Kumar
          </p>
          <p className="text-muted-foreground/60 text-[10px] sm:text-xs mt-1.5 sm:mt-2">
            {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
