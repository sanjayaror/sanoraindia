import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Personal Finance",
    excerpt: "How machine learning is revolutionizing creditworthiness assessment and financial literacy. Explore the technologies shaping tomorrow's financial landscape.",
    category: "Fintech",
    date: "Dec 10, 2025",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    title: "TMJ Therapy: A Comprehensive Approach to Craniofacial Pain",
    excerpt: "Understanding the complex connection between occlusion, posture, and temporomandibular disorders. A deep dive into our treatment philosophy.",
    category: "Clinical Care",
    date: "Dec 5, 2025",
    readTime: "8 min read",
    featured: true,
  },
  {
    id: 3,
    title: "24-Hour Prosthetics: The Technology Behind Rapid Turnaround",
    excerpt: "Inside our high-precision dental laboratory and the CAD-CAM technology that enables same-day restorations without compromising quality.",
    category: "Laboratory",
    date: "Nov 28, 2025",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Tokenized Learning: The 'Learn & Earn' Revolution",
    excerpt: "How gamification and blockchain are transforming financial education, making learning rewarding in more ways than one.",
    category: "Ed-Tech",
    date: "Nov 20, 2025",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 5,
    title: "Digital Dentistry: From Impression to Restoration",
    excerpt: "The complete digital workflow in modern dental manufacturing—how we've eliminated traditional pain points.",
    category: "Laboratory",
    date: "Nov 15, 2025",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Cybersecurity for the Average User: An AI Approach",
    excerpt: "Why personal internet security needs to be simple, and how AI is making it possible for everyone to stay protected.",
    category: "Technology",
    date: "Nov 10, 2025",
    readTime: "7 min read",
    featured: false,
  },
];

const categories = ["All", "Fintech", "Clinical Care", "Laboratory", "Ed-Tech", "Technology"];

export default function Blog() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <>
      <Helmet>
        <title>Blog & Insights | Sanora India Pvt. Ltd.</title>
        <meta 
          name="description" 
          content="Explore insights on dental innovation, AI-driven fintech, and healthcare technology from the Sanora India team." 
        />
      </Helmet>

      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-muted to-background">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Insights & Updates
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
                The Sanora <span className="text-gradient">Blog</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Insights on dental innovation, AI technology, fintech developments, 
                and the future of healthcare from our team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-6 bg-background border-b border-border sticky top-16 z-30 glass">
          <div className="container-custom">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    category === "All"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <h2 className="font-heading font-bold text-2xl mb-8">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group"
                >
                  <Link to={`/blog/${post.id}`} className="block">
                    <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow">
                      {/* Image */}
                      <div className="aspect-[16/9] bg-gradient-to-br from-primary/20 to-gold/20 relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-7xl opacity-30">✨</span>
                        </div>
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="px-3 py-1 rounded-full bg-card/90 text-xs font-medium">
                            Featured
                          </span>
                          <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {post.readTime}
                            </span>
                          </div>
                          <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                            Read More
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {/* All Posts */}
            <h2 className="font-heading font-bold text-2xl mb-8">All Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/blog/${post.id}`} className="block h-full">
                    <div className="bg-card rounded-2xl border border-border overflow-hidden h-full hover:shadow-lg transition-shadow">
                      {/* Image */}
                      <div className="aspect-[16/10] bg-gradient-to-br from-muted to-muted/50 relative">
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full bg-card/90 text-xs font-medium">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
