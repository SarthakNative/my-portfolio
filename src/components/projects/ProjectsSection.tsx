import { motion } from "framer-motion";
import { ExternalLink, Github, Server, Globe, Database, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Pabbly Hook",
    description: "Developed a SaaS platform handling 1M+ requests/hour using React, Node.js, Express, MongoDB, and Redis. Implemented authentication, API integrations, and deployed on AWS EC2.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Redis", "AWS EC2"],
    liveLink: "https://accounts.pabbly.com/login",
    githubLink: null,
    icon: Server,
    featured: true
  },
  {
    title: "Sapphire",
    description: "Frontend project made for a software solutions company featuring modern design and responsive layouts built with React.js and Tailwind CSS.",
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    liveLink: "https://kryzen-frontend-two.vercel.app/",
    githubLink: null,
    icon: Globe,
    featured: true
  },
  {
    title: "Wild Wonder",
    description: "E-commerce replica built with React.js and Redux, integrated with dummy API for cart and orders. Features modern UI/UX and state management.",
    technologies: ["React.js", "Redux", "JavaScript", "API Integration"],
    liveLink: "https://wild-wonder-replica.vercel.app/",
    githubLink: null,
    icon: Globe,
    featured: true
  },
  {
    title: "Screenshot API",
    description: "Built a serverless API in Node.js for screenshot generation and storage in AWS S3. Handles automated screenshot capture and cloud storage integration.",
    technologies: ["Node.js", "AWS Lambda", "AWS S3", "Serverless"],
    liveLink: null,
    githubLink: null,
    icon: Cloud,
    featured: false
  },
  {
    title: "Location API",
    description: "Designed APIs for Geo location services, categories, and distance calculation using Golang and MongoDB. Provides location-based services and spatial queries.",
    technologies: ["GoLang", "MongoDB", "REST API", "Geolocation"],
    liveLink: "https://location-based-api.onrender.com/",
    githubLink: null,
    icon: Database,
    featured: false
  }
];

export const ProjectsSection = () => {
  return (
    <section className="container px-4 py-16">
      <div className="max-w-2xl mb-16">
        <h2 className="text-5xl md:text-6xl font-normal mb-6 tracking-tight text-left">
          Featured
          <br />
          <span className="text-gradient font-medium">Projects</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 text-left">
          A showcase of my recent work, featuring full-stack applications, APIs, and modern web solutions.
        </p>
      </div>

      {/* Featured Projects */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-white mb-8">Featured Work</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.filter(project => project.featured).map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-primary to-accent mr-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    {project.liveLink && (
                      <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.githubLink && (
                      <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Other Projects */}
      <div>
        <h3 className="text-2xl font-semibold text-white mb-8">Other Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.filter(project => !project.featured).map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="flex items-center mb-3">
                  <IconComponent className="w-5 h-5 text-primary mr-3" />
                  <h4 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                </div>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-500">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                
                {project.liveLink && (
                  <Button size="sm" variant="link" className="text-primary hover:text-primary/80 p-0 h-auto" asChild>
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      View Project
                    </a>
                  </Button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* GitHub CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 text-center"
      >
        <p className="text-gray-400 mb-6">
          Want to see more of my work? Check out my GitHub profile for additional projects and contributions.
        </p>
        <Button size="lg" className="button-gradient" asChild>
          <a href="https://github.com/sarthakNative" target="_blank" rel="noopener noreferrer">
            <Github className="w-5 h-5 mr-2" />
            View All Projects on GitHub
          </a>
        </Button>
      </motion.div>
    </section>
  );
};
