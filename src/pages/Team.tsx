import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Linkedin, Mail, Award, Lightbulb, Users, Code } from "lucide-react";
import Layout from "@/components/layout/Layout";

// Team photos
import drSanjayImg from "@/assets/team/dr-sanjay.jpg";
import drShardaImg from "@/assets/team/dr-sharda.jpg";
import drishtiImg from "@/assets/team/drishti.jpg";

const teamMembers = [
  {
    name: "Dr. Sanjay Arora",
    role: "Founder & Clinical Director",
    credentials: "BDS, MDS (Prosthodontics)",
    focus: "Clinical Innovation & R&D",
    icon: Lightbulb,
    image: drSanjayImg,
    bio: "With over 30 years of clinical experience, Dr. Sanjay Arora has pioneered advanced TMJ therapy and neuromuscular dentistry techniques in India. His deep understanding of craniofacial epigenetics and occlusion science has helped thousands of patients with complex dental conditions. He leads Sanora India's research initiatives and ensures clinical excellence across all operations.",
    expertise: [
      "TMJ Disorder Treatment",
      "Neuromuscular Dentistry",
      "Craniofacial Epigenetics",
      "Occlusion Science",
      "Full Mouth Rehabilitation",
    ],
    linkedin: "#",
    email: "dr.sanjay@sanoraindia.com",
  },
  {
    name: "Dr. Sharda Arora",
    role: "Co-Founder & Operations Director",
    credentials: "BDS",
    focus: "Operations & Client Relations",
    icon: Users,
    image: drShardaImg,
    bio: "Dr. Sharda Arora has been the backbone of Swaran Dental Clinic since its founding in 1992. Her patient-first approach and operational excellence have built lasting relationships with clients across Delhi. She oversees day-to-day operations, quality control, and ensures every patient receives personalized care that exceeds expectations.",
    expertise: [
      "Practice Management",
      "Patient Care Coordination",
      "Quality Assurance",
      "Client Relations",
      "Healthcare Operations",
    ],
    linkedin: "#",
    email: "dr.sharda@sanoraindia.com",
  },
  {
    name: "Drishti Arora",
    role: "Technology & Fintech Lead",
    credentials: "AI & Cybersecurity Expert",
    focus: "Fintech & Technology Innovation",
    icon: Code,
    image: drishtiImg,
    bio: "Drishti Arora brings fresh perspective and technical expertise to Sanora India's technology ventures. With a strong background in AI, machine learning, and internet security, she leads the development of AI-driven finance platforms and ed-tech solutions. Her vision is to democratize financial tools and make them accessible to everyone.",
    expertise: [
      "Artificial Intelligence",
      "Machine Learning",
      "Cybersecurity",
      "Fintech Development",
      "Product Strategy",
    ],
    linkedin: "#",
    email: "drishti@sanoraindia.com",
  },
];

export default function Team() {
  return (
    <>
      <Helmet>
        <title>Our Team | Sanora India Pvt. Ltd.</title>
        <meta 
          name="description" 
          content="Meet the leadership team behind Sanora India: Dr. Sanjay Arora, Dr. Sharda Arora, and Drishti Arora—combining clinical expertise with technological innovation." 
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
                Leadership
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                The <span className="text-gradient">Visionaries</span> Behind Sanora
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A family-driven team combining three decades of clinical mastery 
                with cutting-edge technological innovation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Team Members */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-20">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-start ${
                    index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Photo Side */}
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="relative">
                      <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-xl">
                        <img 
                          src={member.image} 
                          alt={`${member.name} - ${member.role}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Focus Badge */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="absolute -bottom-4 -right-4 bg-card rounded-2xl shadow-xl border border-border p-4 flex items-center gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <member.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">Focus Area</div>
                          <div className="font-heading font-semibold text-sm">{member.focus}</div>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Info Side */}
                  <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <div className="mb-6">
                      <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                        {member.name}
                      </h2>
                      <p className="text-primary font-medium text-lg">{member.role}</p>
                      <p className="text-muted-foreground text-sm">{member.credentials}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {member.bio}
                    </p>

                    {/* Expertise */}
                    <div className="mb-8">
                      <h3 className="font-heading font-semibold text-sm text-muted-foreground mb-4">
                        Areas of Expertise
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill) => (
                          <span 
                            key={skill}
                            className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contact Links */}
                    <div className="flex gap-3">
                      <a 
                        href={member.linkedin}
                        className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`${member.name}'s LinkedIn`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a 
                        href={`mailto:${member.email}`}
                        className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary text-secondary-foreground">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
                Our Philosophy
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Family Values, <span className="text-primary">Global Vision</span>
              </h2>
              <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                What started as a family clinic has grown into a multi-vertical enterprise, 
                but our core values remain unchanged: integrity, innovation, and an unwavering 
                commitment to excellence in everything we do.
              </p>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
}
