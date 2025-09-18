import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="w-full py-12 mt-20">
      <div className="container px-4">
        <div className="glass glass-hover rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-medium text-lg">Sarthak Tiwari</h3>
              <p className="text-sm text-muted-foreground">
                Full-stack developer specializing in MERN stack with a passion for building innovative solutions.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://www.linkedin.com/in/sarthak-tiwari-492b59221/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://github.com/sarthakAlle" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sarthakt556@gmail.com" target="blank">
                    <Mail className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Navigation</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#skills" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Projects
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Profiles</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://www.hackerrank.com/profile/sar_tiwari20" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    HackerRank
                  </a>
                </li>
                <li>
                  <a href="https://auth.geeksforgeeks.org/user/sartiwari20" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    GeeksforGeeks
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium">Education</h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-sm text-muted-foreground">
                    B.Tech IT (8.23 CGPA)
                  </span>
                </li>
                <li>
                  <span className="text-sm text-muted-foreground">
                    Jabalpur Engineering College
                  </span>
                </li>
                <li>
                  <a href="mailto:sarthakt556@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    sarthakt556@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} Sarthak Tiwari. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;