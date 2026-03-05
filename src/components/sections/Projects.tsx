"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "Billing & Inventory System",
        description: "A comprehensive project managing products and customer interactions.",
        tech: ["TypeScript", "React", "Node.js"],
        github: "https://github.com/Seevagan-seevagan/billing-inventory-system",
        link: "https://github.com/Seevagan-seevagan/billing-inventory-system",
        image: "/projects/billing.png"
    },
    {
        title: "Blogger App",
        description: "A full-stack Blogger App built with React, Node.js, Express, and MongoDB. Features user authentication and CRUD operations.",
        tech: ["React", "Firebase", "Bootstrap", "Node.js", "MongoDB"],
        github: "https://github.com/Seevagan-seevagan/Blogger-App",
        link: "https://github.com/Seevagan-seevagan/Blogger-App",
        image: "/projects/blogger.png"
    },
    {
        title: "Leads CRM",
        description: "Leads Management Customer Relationship Management system built using the MERN Stack.",
        tech: ["MongoDB", "Express", "React", "Node.js"],
        github: "https://github.com/Seevagan-seevagan/leads-crm-mern",
        link: "https://github.com/Seevagan-seevagan/leads-crm-mern",
        image: "/projects/crm.png"
    },
    {
        title: "CRUD Products",
        description: "A seamless product management system built to handle Create, Read, Update, and Delete operations effectively.",
        tech: ["React", "Node.js", "PostgreSQL"],
        github: "https://github.com/Seevagan-seevagan/my-crud-products",
        link: "https://github.com/Seevagan-seevagan/my-crud-products",
        image: "/projects/crud.png"
    },
    {
        title: "React Job Portal",
        description: "React Job Portal built using React, TypeScript, Redux Toolkit & Bootstrap.",
        tech: ["React", "TypeScript", "Redux Toolkit", "Bootstrap"],
        github: "https://github.com/Seevagan-seevagan/React-Job-Portal",
        link: "https://github.com/Seevagan-seevagan/React-Job-Portal",
        image: "/projects/jobs.png"
    },
    {
        title: "Romantic Birthday Surprise",
        description: "An elegant and interactive web application for a romantic birthday surprise featuring beautiful animations.",
        tech: ["React", "Tailwind CSS", "Framer Motion", "TypeScript"],
        github: "https://github.com/Seevagan-seevagan/romantic-birthday-surprise",
        link: "https://github.com/Seevagan-seevagan/romantic-birthday-surprise",
        image: "/projects/romantic.png"
    },
    {
        title: "Personal Portfolio",
        description: "My personal portfolio website showcasing my skills, experience, and projects in a beautiful UI.",
        tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
        github: "https://github.com/Seevagan-seevagan/seevagan-portfolio",
        link: "https://github.com/Seevagan-seevagan/seevagan-portfolio",
        image: "/projects/portfolio.png"
    }
];

export default function Projects() {
    return (
        <Section id="projects">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-6xl w-full"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
                    <span className="text-primary">03.</span> Projects
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-secondary/30 border border-border/50 rounded-xl overflow-hidden hover:border-primary/50 transition-colors group flex flex-col"
                        >
                            <div className="h-48 relative w-full overflow-hidden border-b border-border/50 group-hover:opacity-90 transition-opacity">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform group-hover:scale-105 duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-4">
                                        <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors">
                                            <Github size={20} />
                                        </a>
                                        <a href={project.link} className="text-muted-foreground hover:text-primary transition-colors">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>
                                <p className="text-muted-foreground mb-6 flex-grow">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
