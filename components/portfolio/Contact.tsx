"use client";

import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { Mail, Linkedin, Github, MapPin, Send, Copy, Check } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "kumarabhay2u@gmail.com",
    href: null,
    copyable: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "abhay-kumar-037699380",
    href: "https://www.linkedin.com/in/abhay-kumar-037699380",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "abhay-kumar-dev",
    href: "https://github.com/abhay-kumar-dev",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kalyani, Nadia, India - 741235",
    href: null,
  },
];

export function Contact() {
  const { ref, isInView } = useInView();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-primary/5 rounded-full blur-3xl translate-x-1/2" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-10 sm:mb-16 ${isInView ? "animate-fade-in-up" : "opacity-0"
            }`}
        >
          <p className="text-primary text-xs sm:text-sm uppercase tracking-widest font-medium mb-3 sm:mb-4">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {"Let's Work"}
            <span className="text-gradient"> Together</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-muted-foreground max-w-lg mx-auto text-sm sm:text-base px-4">
            {"I'm"} always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div
            className={`space-y-4 sm:space-y-6 ${isInView ? "animate-fade-in-left stagger-2" : "opacity-0"
              }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
              Contact Information
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {contactLinks.map((contact, index) => (
                <div
                  key={contact.label}
                  className={`glass p-3 sm:p-4 rounded-lg sm:rounded-xl hover-lift group ${isInView
                      ? `animate-fade-in-left stagger-${index + 2}`
                      : "opacity-0"
                    }`}
                >
                  {contact.copyable ? (
                    <button
                      onClick={() => copyToClipboard(contact.value)}
                      className="flex items-center gap-3 sm:gap-4 w-full cursor-pointer text-left"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                        <contact.icon className="text-primary" size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          {contact.label}
                        </p>
                        <p className="text-foreground font-medium group-hover:text-primary transition-colors text-sm sm:text-base truncate">
                          {contact.value}
                        </p>
                      </div>
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                        {copied ? (
                          <Check className="text-green-500" size={14} />
                        ) : (
                          <Copy className="text-primary" size={14} />
                        )}
                      </div>
                    </button>
                  ) : contact.href ? (
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 sm:gap-4 w-full cursor-pointer"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors shrink-0">
                        <contact.icon className="text-primary" size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          {contact.label}
                        </p>
                        <p className="text-foreground font-medium group-hover:text-primary transition-colors text-sm sm:text-base truncate">
                          {contact.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <contact.icon className="text-primary" size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          {contact.label}
                        </p>
                        <p className="text-foreground font-medium text-sm sm:text-base">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`glass p-5 sm:p-8 rounded-xl sm:rounded-2xl ${isInView ? "animate-fade-in-right stagger-3" : "opacity-0"
              }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
              Send a Message
            </h3>

            <form
              action={`mailto:kumarabhay2u@gmail.com`}
              method="POST"
              encType="text/plain"
              className="space-y-4 sm:space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-secondary/50 border border-border rounded-lg sm:rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm sm:text-base"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-secondary/50 border border-border rounded-lg sm:rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm sm:text-base"
                  placeholder="Your email"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm text-muted-foreground mb-1.5 sm:mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-secondary/50 border border-border rounded-lg sm:rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none text-sm sm:text-base"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 sm:py-4 rounded-lg sm:rounded-xl font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 text-sm sm:text-base"
              >
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
