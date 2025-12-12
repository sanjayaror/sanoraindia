import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Clock, Target, Heart } from "lucide-react";
import Layout from "@/components/layout/Layout";

// Clinic images
import dentalClinicImg from "@/assets/clinic/dental-clinic.jpg";

const values = [
  {
    icon: Target,
    title: "Precision Excellence",
    description: "Every prosthetic, every treatment, every innovation is crafted with meticulous attention to detail.",
  },
  {
    icon: Clock,
    title: "Speed & Reliability",
    description: "24-hour prosthesis capability without compromising on quality—because your patients can't wait.",
  },
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "Three decades of putting patients first, understanding that behind every case is a person's wellbeing.",
  },
  {
    icon: Award,
    title: "Make in India",
    description: "Proudly contributing to India's healthcare and technology ecosystem with world-class standards.",
  },
];

const milestones = [
  { year: "1992", title: "Clinic Founded", description: "Dr. Sanjay and Dr. Sharda Arora establish Swaran Dental Clinic in Green Park, New Delhi, with a vision for comprehensive dental care." },
  { year: "2005", title: "TMJ Specialization", description: "Clinic becomes known for advanced TMJ therapy and neuromuscular dentistry, attracting patients from across India." },
  { year: "2012", title: "Laboratory Established", description: "In-house dental laboratory launched to meet growing demand for precision prosthetics and faster turnaround." },
  { year: "2018", title: "Digital Integration", description: "Full CAD-CAM workflow integration with digital scanners and milling units for precision manufacturing." },
  { year: "2023", title: "MSME Registration", description: "Official MSME registration, marking formal expansion into manufacturing and technology sectors." },
  { year: "2025", title: "Fintech MVP Ready", description: "AI-driven finance and ed-tech platforms complete MVP development, ready for market launch." },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Sanora India Pvt. Ltd.</title>
        <meta 
          name="description" 
          content="Discover the story of Sanora India—32 years of dental excellence, founded by Dr. Sanjay and Dr. Sharda Arora, now pioneering AI-driven innovation." 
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
              className="max-w-4xl"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Our Story
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                Three Decades of <span className="text-gradient">Precision & Care</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From a small clinic in New Delhi to a pioneering force in dental manufacturing 
                and AI innovation—this is the Sanora India story.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Founders Story */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  The Vision Behind <span className="text-gradient-gold">Sanora India</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    In 1992, Dr. Sanjay Arora (BDS, MDS) and Dr. Sharda Arora founded Swaran Dental 
                    Clinic with a simple yet ambitious goal: to provide comprehensive, patient-centered 
                    dental care that addresses not just symptoms, but root causes.
                  </p>
                  <p>
                    Dr. Sanjay's expertise in TMJ therapy and craniofacial epigenetics led to a growing 
                    reputation for handling complex cases that other clinics couldn't solve. This success 
                    created a new challenge—finding laboratories that could match their precision standards.
                  </p>
                  <p>
                    In 2012, rather than compromise on quality, they built their own. The Sanora dental 
                    laboratory was born, equipped with the latest CAD-CAM technology and staffed by master 
                    ceramists with 15+ years of experience.
                  </p>
                  <p>
                    Today, with daughter Drishti Arora leading the technology division, Sanora India is 
                    expanding beyond dentistry into AI-driven fintech and ed-tech—carrying forward the 
                    family's commitment to innovation and excellence.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-xl">
                  <img 
                    src={dentalClinicImg} 
                    alt="Swaran Dental Clinic - Modern treatment room"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating Stats */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-xl border border-border p-6"
                >
                  <div className="text-3xl font-heading font-bold text-primary">32+</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                What Drives Us <span className="text-gradient">Every Day</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Key <span className="text-gradient-gold">Milestones</span>
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-gold to-secondary transform md:-translate-x-1/2" />

                {/* Timeline Events */}
                <div className="space-y-12">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`relative flex flex-col md:flex-row gap-8 ${
                        index % 2 === 0 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      {/* Content */}
                      <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-3">
                            {milestone.year}
                          </div>
                          <h3 className="font-heading font-bold text-xl mb-2">{milestone.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {milestone.description}
                          </p>
                        </div>
                      </div>

                      {/* Dot */}
                      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 top-8" />

                      {/* Empty space for alternating */}
                      <div className="hidden md:block flex-1" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
