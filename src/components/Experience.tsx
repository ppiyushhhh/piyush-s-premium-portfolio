import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Senior DevOps Engineer",
    company: "TechCorp Solutions",
    period: "2023 – Present",
    description:
      "Leading cloud infrastructure modernization. Migrated monolithic deployments to containerized microservices, reducing deployment time by 80%.",
  },
  {
    role: "Cloud Engineer",
    company: "CloudScale Inc.",
    period: "2021 – 2023",
    description:
      "Designed and maintained multi-region AWS architectures. Implemented IaC with Terraform and automated monitoring with Prometheus/Grafana.",
  },
  {
    role: "DevOps Intern",
    company: "StartupHub",
    period: "2020 – 2021",
    description:
      "Built CI/CD pipelines using GitHub Actions and Docker. Automated testing and deployment workflows for 10+ microservices.",
  },
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-2">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative pl-16"
              >
                {/* Dot */}
                <div className="absolute left-[14px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                  <Briefcase size={10} className="text-primary" />
                </div>

                <div className="glass rounded-2xl p-6">
                  <span className="text-xs text-primary font-medium tracking-wider uppercase">
                    {exp.period}
                  </span>
                  <h3 className="font-display font-semibold text-lg mt-1">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{exp.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
