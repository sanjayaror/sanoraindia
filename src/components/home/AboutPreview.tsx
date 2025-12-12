import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const timelineEvents = [
  { year: "1992", title: "Clinic Founded", description: "Swaran Dental Clinic established in Green Park, New Delhi" },
  { year: "2012", title: "Lab Established", description: "In-house dental laboratory for high-precision manufacturing" },
  { year: "2020", title: "Digital Transformation", description: "CAD-CAM and digital scanning integration" },
  { year: "2025", title: "Fintech MVP", description: "AI-driven finance and ed-tech platforms ready for launch" },
];

const values = [
  "Uncompromising Quality Standards",
  "Innovation-First Approach",
  "Patient-Centered Care",
  "Make in India Commitment",
];

export default function AboutPreview() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Three Decades of <span className="text-gradient-gold">Excellence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded by Dr. Sanjay Arora (BDS, MDS) and Dr. Sharda Arora, Sanora India 
              began as a vision to deliver uncompromising dental care. The in-house laboratory 
              was born from a need for precision in complex TMJ and occlusion cases.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Today, we're not just a dental company—we're innovators bridging healthcare 
              expertise with AI-driven technology, ready to transform fintech and ed-tech landscapes.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={value}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{value}</span>
                </motion.div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-hero-gradient hover:opacity-90">
              <Link to="/about">
                Read Our Full Story
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Timeline Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
              <h3 className="font-heading font-semibold text-lg mb-8 text-muted-foreground">
                Our Journey
              </h3>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-[27px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-gold to-secondary" />
                
                {/* Timeline Events */}
                <div className="space-y-6">
                  {timelineEvents.map((event, index) => (
                    <motion.div
                      key={event.year}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex gap-4 group"
                    >
                      <div className="flex-shrink-0 relative">
                        <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center border-2 border-border group-hover:border-primary group-hover:bg-primary/10 transition-colors">
                          <span className="font-heading font-bold text-sm text-primary">
                            {event.year}
                          </span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <h4 className="font-heading font-semibold mb-1 group-hover:text-primary transition-colors">
                          {event.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {event.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
