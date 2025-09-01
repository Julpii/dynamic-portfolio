import React from "react";
import { Briefcase, Code, User } from "lucide-react";

const defaultSkills = [
  {
    name: "Frontend Development",
    description: "Building responsive and interactive web applications using React, HTML, CSS, and JavaScript."
  },
  {
    name: "UI/UX Design",
    description: "Creating intuitive and visually appealing user interfaces with modern design principles."
  },
  {
    name: "Problem Solving",
    description: "Analyzing complex problems and developing efficient, scalable solutions."
  }
];

export const AboutSection = ({ userProfile }) => {
  const bio = userProfile?.portfolio?.bio || "I am a passionate developer and designer who enjoys building clean, modern interfaces and performant web applications.";
  
  
  const skillsToShow = userProfile?.portfolio?.skills?.filter(s => s.name && s.description).slice(0, 3) || defaultSkills;

  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">About Me</h3>

            <p className="text-muted-foreground">
              {bio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="button"> 
                Get In Touch
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {skillsToShow.map((skill, idx) => {
              const icons = [Code, User, Briefcase];
              const Icon = icons[idx % icons.length];
              return (
                <div key={idx} className="gradient-border p-6 card-hover">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-lg">{skill.name}</h4>
                      <p className="text-muted-foreground">{skill.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
