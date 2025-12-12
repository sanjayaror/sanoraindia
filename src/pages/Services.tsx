import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { 
  FlaskConical, 
  Stethoscope, 
  Cpu, 
  Zap, 
  Shield, 
  Clock, 
  Brain,
  Scan,
  Cog,
  Sparkles,
  TrendingUp,
  GraduationCap,
  Lock
} from "lucide-react";
import Layout from "@/components/layout/Layout";

// Clinic images
import dentalLabImg from "@/assets/clinic/dental-lab.jpg";
import dentalClinicImg from "@/assets/clinic/dental-clinic.jpg";
import prostheticsImg from "@/assets/clinic/prosthetics.jpg";

const services = {
  lab: {
    icon: FlaskConical,
    title: "Dental Laboratory",
    subtitle: "High-Precision Manufacturing Excellence",
    description: "Our state-of-the-art dental laboratory combines cutting-edge CAD-CAM technology with master craftsmanship to deliver prosthetics that exceed expectations.",
    image: dentalLabImg,
    features: [
      {
        icon: Clock,
        title: "24-Hour Capability",
        description: "Emergency and rush orders completed within 24 hours without compromising quality.",
      },
      {
        icon: Scan,
        title: "Digital Scanning",
        description: "Intraoral and impression scanning for precise digital models and planning.",
      },
      {
        icon: Cog,
        title: "CAD-CAM Milling",
        description: "Computer-aided design and manufacturing for consistent, accurate restorations.",
      },
      {
        icon: Sparkles,
        title: "Master Ceramists",
        description: "Team with 15+ years experience in aesthetic and functional prosthetics.",
      },
    ],
    capabilities: [
      "Full-contour zirconia crowns and bridges",
      "Porcelain-fused-to-metal restorations",
      "Implant abutments and prosthetics",
      "Full and partial dentures",
      "TMJ splints and appliances",
      "Night guards and retainers",
    ],
  },
  clinic: {
    icon: Stethoscope,
    title: "Clinical Care (Zental)",
    subtitle: "Swaran Dental Clinic Since 1992",
    description: "Under the Zental brand, we offer specialized dental care focusing on complex cases, TMJ disorders, and comprehensive rehabilitation.",
    image: dentalClinicImg,
    features: [
      {
        icon: Brain,
        title: "TMJ Therapy",
        description: "Advanced diagnosis and treatment of temporomandibular joint disorders.",
      },
      {
        icon: Zap,
        title: "Neuromuscular Dentistry",
        description: "Understanding the relationship between muscles, nerves, and dental function.",
      },
      {
        icon: Sparkles,
        title: "Esthetic Prosthodontics",
        description: "Beautiful, natural-looking restorations that enhance your smile.",
      },
      {
        icon: Shield,
        title: "Full Mouth Rehabilitation",
        description: "Comprehensive treatment plans for complex dental conditions.",
      },
    ],
    specialties: [
      "TMJ and craniofacial pain management",
      "Occlusion analysis and correction",
      "Craniofacial epigenetics",
      "Full mouth reconstruction",
      "Implant planning and restoration",
      "Sleep apnea appliances",
    ],
  },
  tech: {
    icon: Cpu,
    title: "Technology & Fintech",
    subtitle: "AI-Driven Innovation for Tomorrow",
    description: "Leveraging our problem-solving DNA from healthcare, we're building AI-powered platforms that democratize finance and education.",
    image: prostheticsImg,
    features: [
      {
        icon: TrendingUp,
        title: "AI Finance Indicators",
        description: "Machine learning models for creditworthiness assessment and market analysis.",
      },
      {
        icon: GraduationCap,
        title: "Learn & Earn Platform",
        description: "Tokenized education platform rewarding users for financial literacy.",
      },
      {
        icon: Lock,
        title: "Internet Security",
        description: "AI-enhanced personal security and privacy protection tools.",
      },
      {
        icon: Brain,
        title: "Smart Analytics",
        description: "Actionable insights for personal finance management.",
      },
    ],
    products: [
      "Creditworthiness assessment engine",
      "Tokenized learning rewards system",
      "Personal finance dashboard",
      "AI security monitoring",
      "Financial literacy modules",
      "Investment recommendation engine",
    ],
  },
};

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Sanora India Pvt. Ltd.</title>
        <meta 
          name="description" 
          content="Explore Sanora India's three verticals: high-precision dental laboratory, clinical care at Zental, and innovative AI-driven fintech solutions." 
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Our Expertise
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                Three Pillars of <span className="text-gradient">Excellence</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From precision dental manufacturing to clinical care and AI innovation—
                discover how Sanora India delivers excellence across every vertical.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Lab Section */}
        <section id="lab" className="section-padding bg-background scroll-mt-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-6 shadow-lg">
                  <FlaskConical className="w-8 h-8 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                  {services.lab.title}
                </h2>
                <p className="text-primary font-medium mb-4">{services.lab.subtitle}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {services.lab.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {services.lab.features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-xl bg-primary/5 border border-primary/10"
                    >
                      <feature.icon className="w-5 h-5 text-primary mb-2" />
                      <h4 className="font-heading font-semibold text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-lg">
                  <img 
                    src={services.lab.image} 
                    alt="Modern dental laboratory with CAD-CAM equipment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
                  <h3 className="font-heading font-semibold text-lg mb-6">Capabilities</h3>
                  <ul className="space-y-3">
                    {services.lab.capabilities.map((cap, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Clinic Section */}
        <section id="clinic" className="section-padding bg-muted scroll-mt-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:order-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold/70 flex items-center justify-center mb-6 shadow-lg">
                  <Stethoscope className="w-8 h-8 text-gold-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                  {services.clinic.title}
                </h2>
                <p className="text-gold font-medium mb-4">{services.clinic.subtitle}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {services.clinic.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {services.clinic.features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-xl bg-gold/5 border border-gold/10"
                    >
                      <feature.icon className="w-5 h-5 text-gold mb-2" />
                      <h4 className="font-heading font-semibold text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:order-1 space-y-6"
              >
                <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-lg">
                  <img 
                    src={services.clinic.image} 
                    alt="Modern dental clinic treatment room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
                  <h3 className="font-heading font-semibold text-lg mb-6">Specialties</h3>
                  <ul className="space-y-3">
                    {services.clinic.specialties.map((spec, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 rounded-full bg-gold" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tech Section */}
        <section id="tech" className="section-padding bg-secondary text-secondary-foreground scroll-mt-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg">
                  <Cpu className="w-8 h-8 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                  {services.tech.title}
                </h2>
                <p className="text-primary font-medium mb-4">{services.tech.subtitle}</p>
                <p className="text-secondary-foreground/70 leading-relaxed mb-8">
                  {services.tech.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {services.tech.features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-xl bg-secondary-foreground/5 border border-secondary-foreground/10"
                    >
                      <feature.icon className="w-5 h-5 text-primary mb-2" />
                      <h4 className="font-heading font-semibold text-sm mb-1">{feature.title}</h4>
                      <p className="text-xs text-secondary-foreground/60">{feature.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-secondary-foreground/5 rounded-2xl border border-secondary-foreground/10 p-8">
                  <h3 className="font-heading font-semibold text-lg mb-6">Products in Development</h3>
                  <ul className="space-y-3">
                    {services.tech.products.map((product, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm text-secondary-foreground/80">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {product}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-secondary-foreground/10">
                    <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
                      MVP Ready • Launching 2025
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
