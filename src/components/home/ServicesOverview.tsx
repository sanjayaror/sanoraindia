import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FlaskConical, 
  Stethoscope, 
  Cpu, 
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Brain
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "lab",
    icon: FlaskConical,
    title: "Dental Laboratory",
    subtitle: "High-Precision Manufacturing",
    description: "Ultra-fast CAD-CAM production with digital scanners and milling units. Our master ceramists deliver exceptional prosthetics with 24-hour capability.",
    features: [
      { icon: Clock, text: "24-Hour Turnaround" },
      { icon: Zap, text: "CAD-CAM Technology" },
      { icon: Shield, text: "15+ Years Team Experience" },
    ],
    gradient: "from-primary to-primary/70",
    bgColor: "bg-primary/5",
  },
  {
    id: "clinic",
    icon: Stethoscope,
    title: "Clinical Care",
    subtitle: "Zental by Swaran Dental Clinic",
    description: "Specialized TMJ therapy, craniofacial epigenetics, neuro-muscular dentistry, and comprehensive full mouth rehabilitation since 1992.",
    features: [
      { icon: Brain, text: "TMJ Specialists" },
      { icon: Shield, text: "32 Years Excellence" },
      { icon: Zap, text: "Advanced Prosthetics" },
    ],
    gradient: "from-gold to-gold/70",
    bgColor: "bg-gold/5",
  },
  {
    id: "tech",
    icon: Cpu,
    title: "Technology & Fintech",
    subtitle: "AI-Driven Innovation",
    description: "Pioneering AI-based finance indicators, tokenized learning platforms, and enhanced internet security tools. MVP ready and launching soon.",
    features: [
      { icon: Brain, text: "AI-Powered Tools" },
      { icon: Shield, text: "Security Focused" },
      { icon: Zap, text: "MVP Ready" },
    ],
    gradient: "from-secondary to-secondary/70",
    bgColor: "bg-secondary/5",
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-subtle-gradient">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Expertise
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Three Pillars of <span className="text-gradient">Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From precision dental manufacturing to cutting-edge AI solutions, 
            we're building the future while honoring three decades of expertise.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className={`h-full rounded-2xl ${service.bgColor} border border-border p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-primary font-medium mb-4">
                  {service.subtitle}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <feature.icon className="w-4 h-4 text-primary" />
                      <span className="text-foreground/80">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <Link
                  to={`/services#${service.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" variant="outline" className="border-2">
            <Link to="/services">
              Explore All Services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
