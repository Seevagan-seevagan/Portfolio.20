"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { Mail } from "lucide-react";

export default function Contact() {
    return (
        <Section id="contact" className="min-h-[70vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto text-center space-y-6"
            >
                <span className="text-primary font-medium tracking-wider">04. What&apos;s Next?</span>
                <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    I&apos;m currently looking for new opportunities, my inbox is always open.
                    Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                </p>

                <div className="pt-8">
                    <a
                        href="mailto:hello@example.com"
                        className="inline-flex items-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-transform active:scale-95 shadow-lg shadow-primary/25"
                    >
                        <Mail className="mr-2 h-5 w-5" />
                        Say Hello
                    </a>
                </div>
            </motion.div>
        </Section>
    );
}
