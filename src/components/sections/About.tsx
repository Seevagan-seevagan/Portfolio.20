"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import Image from "next/image";

export default function About() {
    return (
        <Section id="about">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
                    <span className="text-primary">01.</span> About Me
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                        <p>
                            As a fullstack developer, I excel in both front-end and back-end technologies, ensuring a cohesive user experience. My expertise spans various frameworks and languages, allowing me to build robust applications from the ground up. I thrive on tackling complex challenges and implementing innovative solutions. Collaboration is key, as I enjoy working closely with designers and stakeholders to align on goals. Driven by a passion for continuous learning, I stay updated on industry trends to deliver the best results.
                        </p>

                    </div>

                    <div className="relative group">
                        <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-primary to-purple-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
                        <div className="relative aspect-square rounded-xl overflow-hidden bg-muted border border-border">
                            <Image
                                src="/seevagan.jpeg"
                                alt="Seevagan"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
