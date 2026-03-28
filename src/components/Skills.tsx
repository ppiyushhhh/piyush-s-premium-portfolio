import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Cloud, Container, GitBranch, Terminal, Database, Shield,
  Server, Monitor, Workflow, Code2, Boxes, Lock,
} from "lucide-react";

const skills = [
  { name: "AWS", icon: Cloud },
  { name: "Docker", icon: Container },
  { name: "Kubernetes", icon: Boxes },
  { name: "Terraform", icon: Code2 },
  { name: "CI/CD", icon: Workflow },
  { name: "Linux", icon: Terminal },
  { name: "Git", icon: GitBranch },
  { name: "Databases", icon: Database },
  { name: "Monitoring", icon: Monitor },
  { name: "Networking", icon: Server },
  { name: "Security", icon: Shield },
  { name: "IAM", icon: Lock },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-2">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="glass rounded-xl p-6 flex flex-col items-center gap-3 hover-lift hover-glow cursor-default group"
            >
              <skill.icon
                size={28}
                className="text-muted-foreground group-hover:text-primary transition-colors duration-300"
              />
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
