import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Stethoscope, Cpu, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "32+", label: "Years Clinical Legacy" },
  { value: "12+", label: "Years Manufacturing" },
  { value: "24hr", label: "Prosthesis Delivery" },
  { value: "MVP", label: "Fintech Ready" },
];

const verticals = [
  {
    icon: FlaskConical,
    title: "Dental Laboratory",
    description: "CAD-CAM precision manufacturing with 24-hour turnaround capability.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Stethoscope,
    title: "Clinical Care (Zental)",
    description: "Specialized TMJ therapy, occlusion, and full mouth rehabilitation.",
    color: "bg-gold/10 text-gold",
  },
  {
    icon: Cpu,
    title: "Technology & Fintech",
    description: "AI-driven finance indicators and tokenized learning platforms.",
    color: "bg-secondary/10 text-secondary",
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container-custom relative pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">MSME Registered • Est. 1992</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
              Precision Dentistry & 
              <span className="text-gradient block mt-2">Future-Driven AI Solutions</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Sanora India bridges three decades of clinical excellence with cutting-edge 
              fintech and ed-tech innovation. Your trusted partner for precision and progress.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button asChild size="lg" className="bg-hero-gradient hover:opacity-90 shadow-lg group">
                <Link to="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 hover:bg-muted">
                <Link to="/services">Discover Our Technology</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center md:text-left"
                >
                  <div className="text-2xl md:text-3xl font-heading font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative bg-card rounded-3xl shadow-xl overflow-hidden border border-border">
              <div className="absolute inset-0 bg-hero-gradient opacity-5" />
              
              <div className="p-8 md:p-10">
                <h3 className="font-heading font-semibold text-lg mb-6 text-muted-foreground">
                  Our Three Verticals
                </h3>
                
                <div className="space-y-4">
                  {verticals.map((vertical, index) => (
                    <motion.div
                      key={vertical.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.15 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-xl ${vertical.color} flex items-center justify-center flex-shrink-0`}>
                        <vertical.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold mb-1 group-hover:text-primary transition-colors">
                          {vertical.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {vertical.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Trusted Badge */}
                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Trusted by <span className="font-semibold text-foreground">50+</span> dental clinics
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div 
                        key={i} 
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-muted border-2 border-card"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -left-4 bg-gold text-gold-foreground px-5 py-3 rounded-xl shadow-lg font-heading font-semibold text-sm"
            >
              🇮🇳 Make in India
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
