import { motion } from "framer-motion";
import { Database, Globe, Server, Code2, Cloud, GitBranch } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Globe,
    skills: ["React.js", "Redux", "TailwindCSS", "Bootstrap", "HTML5", "CSS3"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    category: "Backend", 
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "WebSockets"],
    color: "from-green-500 to-emerald-500"
  },
  {
    category: "Database",
    icon: Database,
    skills: ["MongoDB", "Mongoose", "MySQL", "Redis"],
    color: "from-purple-500 to-violet-500"
  },
  {
    category: "DevOps & Tools",
    icon: Cloud,
    skills: ["AWS (EC2, Lambda, S3)", "Docker", "Firebase", "Linux"],
    color: "from-orange-500 to-red-500"
  },
  {
    category: "Development Tools",
    icon: GitBranch,
    skills: ["Git", "GitHub", "Postman", "VS Code"],
    color: "from-pink-500 to-rose-500"
  },
  {
    category: "Programming",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "GoLang"],
    color: "from-indigo-500 to-blue-500"
  }
];

export const SkillsSection = () => {
  return (
    <section className="container px-4 py-24">
      <div className="max-w-2xl mb-16">
        <h2 className="text-5xl md:text-6xl font-normal mb-6 tracking-tight text-left">
          Technical
          <br />
          <span className="text-gradient font-medium">Skills & Expertise</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 text-left">
          Comprehensive skill set spanning full-stack development, cloud technologies, and modern development practices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skillGroup, index) => {
          const IconComponent = skillGroup.icon;
          return (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${skillGroup.color} mr-4`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">{skillGroup.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};