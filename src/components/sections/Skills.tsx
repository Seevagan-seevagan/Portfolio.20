"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";

const skills = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "GraphQL",
    "Git",
    "Framer Motion",
    "Docker",
    "AWS",
];

export default function Skills() {
    return (
        <Section id="skills">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
                    <span className="text-primary">02.</span> Skills
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            className="bg-secondary/50 border border-border/50 p-4 rounded-lg text-center font-medium hover:border-primary/50 transition-colors"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </Section>
    );
}
