import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  GraduationCap, 
  Lock, 
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Rocket
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const projects = [
  {
    id: "finance-ai",
    title: "AI Finance Indicator Ecosystem",
    category: "Fintech",
    status: "MVP Complete",
    statusColor: "bg-primary/20 text-primary",
    icon: TrendingUp,
    description: "A comprehensive AI-powered platform for creditworthiness assessment and financial analysis, designed to democratize access to financial insights.",
    problem: "Traditional credit scoring excludes millions. Small businesses and individuals lack tools to understand their financial health.",
    solution: "Machine learning models analyze alternative data points to provide more inclusive creditworthiness assessments and actionable insights.",
    features: [
      "Alternative data creditworthiness scoring",
      "Real-time market sentiment analysis",
      "Personal finance health dashboard",
      "Predictive financial planning tools",
      "API for B2B integrations",
    ],
    techStack: ["Python", "TensorFlow", "React", "Node.js", "PostgreSQL"],
    timeline: "Q1 2025 Launch",
  },
  {
    id: "learn-earn",
    title: "Tokenized Learning Platform",
    category: "Ed-Tech",
    status: "In Development",
    statusColor: "bg-gold/20 text-gold",
    icon: GraduationCap,
    description: "A 'learn and earn' platform where users gain financial literacy while earning tokens for completing modules and achieving milestones.",
    problem: "Financial literacy is low, especially among youth. Traditional education lacks incentives and practical application.",
    solution: "Gamified learning with real rewards. Users earn tokens that can be redeemed, creating a sustainable engagement loop.",
    features: [
      "Interactive financial literacy modules",
      "Token rewards for completion",
      "Peer-to-peer learning challenges",
      "Real-world investment simulations",
      "Progress tracking and certifications",
    ],
    techStack: ["React Native", "Blockchain", "Node.js", "MongoDB"],
    timeline: "Q2 2025 Beta",
  },
  {
    id: "security-ai",
    title: "AI Internet Security Suite",
    category: "Cybersecurity",
    status: "Research Phase",
    statusColor: "bg-secondary/20 text-secondary-foreground",
    icon: Lock,
    description: "Personal internet security tools powered by AI, protecting users from phishing, data breaches, and privacy violations.",
    problem: "Cyber threats are increasingly sophisticated. Average users lack tools to protect their digital identity and finances.",
    solution: "AI-powered monitoring and protection that's simple enough for anyone to use, with proactive threat detection.",
    features: [
      "Real-time phishing detection",
      "Dark web monitoring",
      "Password security analysis",
      "Privacy score dashboard",
      "Automated threat response",
    ],
    techStack: ["Python", "Machine Learning", "Browser Extensions", "Cloud Infrastructure"],
    timeline: "Q3 2025 Alpha",
  },
];

export default function Projects() {
  return (
    <>
      <Helmet>
        <title>Projects & Future Plans | Sanora India Pvt. Ltd.</title>
        <meta 
          name="description" 
          content="Discover Sanora India's innovative tech projects: AI finance indicators, tokenized learning platforms, and cybersecurity solutions." 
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
                Innovation Lab
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                Building the <span className="text-gradient">Future</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From healthcare precision to AI-driven innovation—explore the projects 
                that will define Sanora India's next chapter.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-16">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start"
                >
                  {/* Info */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-hero-gradient flex items-center justify-center shadow-lg">
                        <project.icon className="w-7 h-7 text-primary-foreground" />
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">{project.category}</span>
                        <h2 className="font-heading font-bold text-2xl md:text-3xl">
                          {project.title}
                        </h2>
                      </div>
                    </div>

                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${project.statusColor}`}>
                      {project.status} • {project.timeline}
                    </span>

                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                        <h4 className="font-heading font-semibold text-sm text-destructive mb-1">The Problem</h4>
                        <p className="text-sm text-muted-foreground">{project.problem}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                        <h4 className="font-heading font-semibold text-sm text-primary mb-1">Our Solution</h4>
                        <p className="text-sm text-muted-foreground">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 rounded-full bg-muted text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features Card */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
                      <h3 className="font-heading font-semibold text-lg mb-6">Key Features</h3>
                      <ul className="space-y-4">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Investor CTA */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Interested in <span className="text-gradient-gold">Partnering?</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We're actively seeking strategic partners and investors to help scale our 
                technology ventures. Download our materials or get in touch directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-hero-gradient hover:opacity-90">
                  <Link to="/contact">
                    Schedule a Meeting
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-2">
                  Download Pitch Deck
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
}
