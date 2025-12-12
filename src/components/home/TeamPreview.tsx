import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

// Team photos
import drSanjayImg from "@/assets/team/dr-sanjay.jpg";
import drShardaImg from "@/assets/team/dr-sharda.jpg";
import drishtiImg from "@/assets/team/drishti.jpg";

const teamMembers = [
  {
    name: "Dr. Sanjay Arora",
    role: "Founder & Clinical Director",
    credentials: "BDS, MDS",
    bio: "Leading clinical innovation and R&D with 30+ years of expertise in TMJ therapy and neuromuscular dentistry.",
    focus: "Clinical Innovation & R&D",
    image: drSanjayImg,
  },
  {
    name: "Dr. Sharda Arora",
    role: "Co-Founder & Operations Director",
    credentials: "BDS",
    bio: "Managing operations and client relations, ensuring seamless care delivery and quality standards.",
    focus: "Operations & Client Relations",
    image: drShardaImg,
  },
  {
    name: "Drishti Arora",
    role: "Technology & Fintech Lead",
    credentials: "AI & Security Expert",
    bio: "Spearheading AI-driven finance platforms with expertise in coding, machine learning, and internet security.",
    focus: "Fintech & Technology",
    image: drishtiImg,
  },
];

export default function TeamPreview() {
  return (
    <section className="section-padding bg-secondary text-secondary-foreground overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            Meet the <span className="text-primary">Visionaries</span>
          </h2>
          <p className="text-lg text-secondary-foreground/70 leading-relaxed">
            A family-driven team combining clinical mastery with technological innovation.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className="bg-secondary-foreground/5 rounded-2xl p-6 border border-secondary-foreground/10 h-full hover:bg-secondary-foreground/10 transition-colors">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <h3 className="font-heading font-bold text-xl mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-1">
                  {member.role}
                </p>
                <p className="text-secondary-foreground/50 text-xs mb-4">
                  {member.credentials}
                </p>
                
                <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                  {member.focus}
                </div>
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
          className="text-center"
        >
          <Button asChild size="lg" variant="outline" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10">
            <Link to="/team">
              Meet the Full Team
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
