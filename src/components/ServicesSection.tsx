import { motion } from "framer-motion";
import { 
  Sparkles, Video, Megaphone, Film, Youtube, GraduationCap, 
  Mic, Tv, Clapperboard, Scissors 
} from "lucide-react";

const services = [
  { icon: Sparkles, title: "AI Video Generation", desc: "Text-to-video, AI avatars, AI voiceovers" },
  { icon: Video, title: "AI Videography", desc: "AI-enhanced shooting and editing" },
  { icon: Megaphone, title: "Commercial Ads", desc: "High-converting ad videos" },
  { icon: Film, title: "Instagram Reels", desc: "Viral short-form social content" },
  { icon: Youtube, title: "YouTube Automation", desc: "Cash cow & faceless channels" },
  { icon: GraduationCap, title: "Educational Videos", desc: "Explainer & course content" },
  { icon: Mic, title: "Podcast Editing", desc: "Full audio-visual podcast production" },
  { icon: Tv, title: "Brand Promos", desc: "Promotional brand storytelling" },
  { icon: Clapperboard, title: "Documentary Editing", desc: "Cinematic documentary style" },
  { icon: Scissors, title: "Short & Long-form", desc: "Content for every platform" },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 gradient-soft-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            End-to-end video production services powered by creativity and AI
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-6 text-center hover:-translate-y-1 hover:shadow-hover transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-sm mb-1 text-foreground">{service.title}</h3>
              <p className="text-xs text-muted-foreground">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
