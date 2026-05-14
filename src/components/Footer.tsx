import { Github, Linkedin, Heart } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground flex items-center gap-1">
        Built with <Heart size={14} className="text-accent" /> by Piyush Prasad
      </p>
      <div className="flex items-center gap-4">
        <a href="https://github.com/piyushprasad" target="_blank" rel="noopener noreferrer" aria-label="Piyush Prasad's GitHub profile" className="text-muted-foreground hover:text-foreground transition-colors">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com/in/piyushprasad" target="_blank" rel="noopener noreferrer" aria-label="Piyush Prasad's LinkedIn profile" className="text-muted-foreground hover:text-foreground transition-colors">
          <Linkedin size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
