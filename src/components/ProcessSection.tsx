import { motion } from "framer-motion";
import { Eye, FileText, Wand2, Rocket } from "lucide-react";

const steps = [
  { icon: Eye, title: "Understanding Your Vision", desc: "Deep dive into your goals, audience, and brand identity" },
  { icon: FileText, title: "Script & Concept Planning", desc: "Storyboarding, scripting, and creative direction" },
  { icon: Wand2, title: "Editing & AI Enhancement", desc: "Professional editing with AI-powered tools and effects" },
  { icon: Rocket, title: "Final Delivery & Optimization", desc: "Platform-optimized export with revisions included" },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            My Working <span className="gradient-text">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A streamlined workflow designed for quality and efficiency
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center relative"
            >
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-sm">
                <step.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-5xl font-bold text-primary/10 absolute top-0 right-4 font-display">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
