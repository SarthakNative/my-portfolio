import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Outlier",
    position: "Freelance LLM Trainer",
    duration: "Oct 2024 - Present",
    location: "Remote",
    description: "Refined LLMs (ChatGPT, Claude, Gemini, Grok) with focus on coding tasks including MERN stack projects.",
    type: "current"
  },
  {
    company: "Reak Infotech", 
    position: "Associate Software Developer",
    duration: "Feb 2025 - Apr 2025",
    location: "Jabalpur, India",
    description: "Developed fullstack applications using React Native frontend and Node.js/Golang backend.",
    type: "future"
  },
  {
    company: "Pabbly",
    position: "Associate Software Developer", 
    duration: "Mar 2024 - Feb 2025",
    location: "Bhopal, India",
    description: "Built and optimized a SaaS product using MERN stack, handling thousands of requests daily. Deployed scalable backend services on AWS EC2 and Lambda.",
    type: "recent"
  },
  {
    company: "HummingBird Web Solutions",
    position: "Associate Software Developer",
    duration: "Dec 2023 - Jan 2024", 
    location: "Pune, India",
    description: "Worked on React.js and Node.js applications in Linux environment.",
    type: "past"
  },
  {
    company: "Kreeti Technologies Pvt Ltd",
    position: "Trainee Web Developer",
    duration: "May 2023 - Nov 2023",
    location: "Remote",
    description: "Built frontend apps in HTML, CSS, Bootstrap, and gained hands-on experience with Git, MVC architecture, and Linux.",
    type: "past"
  }
];

export const ExperienceSection = () => {
  return (
    <section className="container px-4 py-16">
      <div className="max-w-2xl mb-16">
        <h2 className="text-5xl md:text-6xl font-normal mb-6 tracking-tight text-left">
          Professional
          <br />
          <span className="text-gradient font-medium">Experience</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 text-left">
          Journey through various roles and companies, building expertise in full-stack development and modern technologies.
        </p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
        
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-start ml-16"
            >
              {/* Timeline dot */}
              <div className="absolute -left-20 top-6 w-4 h-4 bg-primary rounded-full border-4 border-black"></div>
              
              <div className="glass rounded-xl p-6 w-full hover:bg-white/10 transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">{exp.position}</h3>
                    <h4 className="text-lg text-primary font-medium">{exp.company}</h4>
                  </div>
                  
                  <div className="flex flex-col lg:items-end mt-2 lg:mt-0">
                    <div className="flex items-center text-gray-400 mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">{exp.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-400">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                
                {exp.type === 'current' && (
                  <div className="mt-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      <Briefcase className="w-3 h-3 mr-1" />
                      Current Position
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};