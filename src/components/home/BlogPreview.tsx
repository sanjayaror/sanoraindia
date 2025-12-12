import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Personal Finance",
    excerpt: "How machine learning is revolutionizing creditworthiness assessment and financial literacy.",
    category: "Fintech",
    date: "Dec 10, 2025",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "TMJ Therapy: A Comprehensive Approach",
    excerpt: "Understanding the connection between occlusion, posture, and temporomandibular disorders.",
    category: "Clinical Care",
    date: "Dec 5, 2025",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "24-Hour Prosthetics: How We Do It",
    excerpt: "Inside our high-precision dental laboratory and the technology behind rapid turnaround.",
    category: "Laboratory",
    date: "Nov 28, 2025",
    readTime: "4 min read",
  },
];

export default function BlogPreview() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Insights & Updates
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              Latest from <span className="text-gradient">Our Blog</span>
            </h2>
          </div>
          <Button asChild variant="outline" className="border-2 self-start md:self-auto">
            <Link to="/blog">
              View All Posts
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <Link to={`/blog/${post.id}`} className="block h-full">
                <div className="bg-card rounded-2xl border border-border overflow-hidden h-full hover:shadow-lg transition-shadow">
                  {/* Image Placeholder */}
                  <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-20">📰</span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-card/90 text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors" />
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
  );
}
