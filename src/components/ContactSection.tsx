import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send, Instagram, Youtube, Linkedin, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          project_type: form.projectType,
          budget: form.budget,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("Message sent successfully, We will get back to you soon");

        // Reset form
        setForm({
          name: "",
          email: "",
          projectType: "",
          budget: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Something went wrong ❌, Please try again");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 text-sm";

  return (
    <section id="contact" className="py-24 gradient-soft-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Let's Create Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to elevate your video content? Let's discuss your project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <select
                className={inputClass}
                value={form.projectType}
                onChange={(e) =>
                  setForm({ ...form, projectType: e.target.value })
                }
                required
              >
                <option value="">Project Type</option>
                <option value="commercial">Commercial Ad</option>
                <option value="reels">Instagram Reels</option>
                <option value="youtube">YouTube Video</option>
                <option value="ai-video">AI Video Generation</option>
                <option value="podcast">Podcast Editing</option>
                <option value="educational">Educational Content</option>
                <option value="brand">Brand Promo</option>
                <option value="other">Other</option>
              </select>

              <select
                className={inputClass}
                value={form.budget}
                onChange={(e) =>
                  setForm({ ...form, budget: e.target.value })
                }
                required
              >
                <option value="">Budget Range</option>
                <option value="less-than-100">less than $10</option>
                <option value="100-200">$10 – $100</option>
                <option value="100-200">$100 – $200</option>
                <option value="200-500">$200 – $500</option>
                <option value="500-1000">$500 – $1,000</option>
                <option value="1000-plus">$1,000+</option>
              </select>
            </div>

            <textarea
              placeholder="Tell me about your project..."
              rows={5}
              className={inputClass + " resize-none"}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              required
            />

            <Button
              variant="hero"
              type="submit"
              className="w-full sm:w-auto"
              disabled={loading}
            >
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-semibold text-xl mb-4 text-foreground">
                Connect With Me
              </h3>
              <p className="text-muted-foreground text-sm mb-8">
                Follow my work and reach out on your preferred platform.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/kaizen_parakh?igsh=MXBieDY2aWVxdmVlbw==" },
                  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/parakh-agrawal-309752258" },
                  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/917067206094?text=Hi%20Parakh%2C%20I%20want%20to%20discuss%20a%20video%20project." },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground hover:scale-110 hover:shadow-hover transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;