import { motion } from "framer-motion";
import { Github, Linkedin, ArrowDown } from "lucide-react";
import WaveBackground from "./WaveBackground";
import profileImg from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <WaveBackground />

      {/* Gradient orbs */}
      <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-20 left-1/4 w-80 h-80 rounded-full bg-accent/10 blur-[100px] animate-pulse-glow" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 pt-24">
        {/* Text */}
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm tracking-widest uppercase text-muted-foreground mb-4"
          >
            Cloud & DevOps Engineer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6"
          >
            Piyush{" "}
            <span className="gradient-text">Prasad</span>{" "}
            <span className="text-muted-foreground">— Cloud & DevOps Engineer</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed"
          >
            Building resilient cloud infrastructure and automating everything.
            Passionate about scalable systems, CI/CD, and modern DevOps practices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://github.com/piyushprasad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Piyush Prasad's GitHub profile"
              className="p-3 rounded-xl glass hover-glow hover:border-primary/50 transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/piyushprasad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Piyush Prasad's LinkedIn profile"
              className="p-3 rounded-xl glass hover-glow hover:border-primary/50 transition-all"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#contact"
              className="ml-4 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative flex-shrink-0"
        >
          <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden ring-2 ring-primary/30 ring-offset-4 ring-offset-background animate-float">
            <img
              src={profileImg}
              alt="Piyush Prasad"
              className="w-full h-full object-cover"
              width={512}
              height={512}
            />
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl -z-10" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-muted-foreground animate-bounce block">
          <ArrowDown size={20} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
