import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Kothari Jewellers",
    role: "Jewellery Store (Tendukheda)",
    review: "We wanted premium-looking gold and diamond showcase videos for Instagram. Parakh made our products look elegant and luxurious. The reels helped us attract new walk-in customers.",
  },
  {
    name: "Neha Verma",
    role: "Lifestyle Content Creator",
    review: "Super creative and understands exactly what works on Instagram. My engagement improved noticeably after switching to his edits. Very professional and always delivers on time.",
  },
  {
    name: "Priya Kulkarni",
    role: "Small Business Owner (Handmade Crafts Brand)",
    review: "I needed product videos for my store and he made them look so professional. The transitions and color grading were perfect. Sales actually improved after posting the videos.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 gradient-soft-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            What clients say about working with me
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-8 border-l-4 border-l-primary hover:-translate-y-1 hover:shadow-hover transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.review}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
