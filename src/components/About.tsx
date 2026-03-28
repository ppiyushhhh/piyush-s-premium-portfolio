import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full mb-8" />
          <div className="glass rounded-2xl p-8 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm Piyush Prasad — a Cloud & DevOps Engineer who thrives on building reliable, 
              scalable infrastructure. I work at the intersection of development and operations, 
              turning complex deployment challenges into automated, repeatable solutions.
            </p>
            <p>
              My toolkit spans AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines. 
              I believe in infrastructure as code, observability-first design, and shipping 
              with confidence. When I'm not automating deployments, I'm exploring new cloud-native 
              technologies and contributing to open-source projects.
            </p>
            <p>
              I'm driven by the belief that great infrastructure should be invisible — 
              it just works, scales, and never wakes you up at 3 AM.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
