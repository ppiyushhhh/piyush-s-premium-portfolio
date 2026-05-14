import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Cloud Infrastructure Automation",
    description: "Automated multi-region AWS infrastructure using Terraform modules with zero-downtime deployments and auto-scaling.",
    tags: ["Terraform", "AWS", "Python"],
    github: "#",
    live: "#",
  },
  {
    title: "Kubernetes Cluster Manager",
    description: "Custom K8s operator for managing multi-tenant clusters with automated resource allocation and monitoring.",
    tags: ["Kubernetes", "Go", "Prometheus"],
    github: "#",
    live: "#",
  },
  {
    title: "CI/CD Pipeline Framework",
    description: "Reusable CI/CD pipeline templates supporting Docker builds, testing, and blue-green deployments across environments.",
    tags: ["GitHub Actions", "Docker", "Bash"],
    github: "#",
    live: "#",
  },
  {
    title: "Infrastructure Monitoring Dashboard",
    description: "Real-time monitoring dashboard with custom Grafana panels, alerting, and incident management integration.",
    tags: ["Grafana", "Prometheus", "Node.js"],
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-6 hover-lift group"
            >
              <h3 className="font-display font-semibold text-xl mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.github}
                  aria-label={`${project.title} GitHub repository`}
                  className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors"
                >
                  <Github size={16} />
                </a>
                <a
                  href={project.live}
                  aria-label={`${project.title} live demo`}
                  className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
