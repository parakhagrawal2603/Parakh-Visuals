import { motion } from "framer-motion";

const skills = [
  "AI Video Generation", "AI Videography", "Commercial Editing", "Reels Editing",
  "YouTube Cash Cow", "Educational Content", "Podcast Editing", "Motion Graphics", "Brand Promos"
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            I'm a professional video editor specializing in AI-powered workflows, cinematic storytelling, 
            and brand-focused content creation. With years of experience crafting videos for startups, 
            influencers, and enterprises worldwide, I deliver premium quality with fast turnarounds.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            My approach combines creative storytelling with cutting-edge AI tools to produce content 
            that not only looks stunning but drives real results. Every project is treated as a 
            partnership — your vision, amplified.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto"
        >
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full text-sm font-medium gradient-soft-bg text-primary border border-primary/10 hover:border-primary/30 transition-colors duration-200"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
