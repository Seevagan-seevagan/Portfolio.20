"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
    return (
        <Section id="home" className="pt-32 flex flex-col justify-center min-h-[90vh]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
            >
                <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                    Available for Hire
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                    Hi, I&apos;m <span className="text-primary">Seevagan</span>
                    <br />
                    <span className="text-muted-foreground">Full Stack Developer</span>
                </h1>
                <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
                    I build accessible, pixel-perfect, performant, and responsive web experiences.
                    Passionate about cutting-edge technologies and creating seamless user interfaces.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                    <a
                        href="#projects"
                        className="inline-flex items-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium transition-transform hover:scale-105 active:scale-95"
                    >
                        View Projects <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center px-6 py-3 rounded-lg border border-border bg-background hover:bg-muted transition-colors font-medium"
                    >
                        Contact Me
                    </a>
                </div>

                <div className="flex gap-4 pt-8 text-muted-foreground">
                    <a href="https://github.com/Seevagan-seevagan" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        <Github className="h-6 w-6" />
                    </a>
                    <a href="https://www.linkedin.com/in/seevagan-seevagan-56615a293" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                        <Linkedin className="h-6 w-6" />
                    </a>
                    <a href="mailto:seevagandaass@gmail.com" className="hover:text-primary transition-colors">
                        <Mail className="h-6 w-6" />
                    </a>
                </div>
            </motion.div>
        </Section>
    );
}
