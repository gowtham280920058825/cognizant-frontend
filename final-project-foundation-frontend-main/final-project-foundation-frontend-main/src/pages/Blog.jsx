import PageHeader from '../components/common/PageHeader';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const featured = {
  tag: 'Featured Insight',
  title: 'The future of generative AI in financial services',
  excerpt: 'How banks and investment firms are deploying large language models to automate compliance, enhance risk modeling, and transform customer service.',
  date: 'October 12, 2026',
  author: 'David Chen, CTO'
};

const articles = [
  {
    title: 'Migrating legacy monoliths to cloud-native architectures',
    excerpt: 'A comprehensive guide to untangling legacy code and embracing microservices on AWS and Azure.',
    date: 'September 28, 2026',
    category: 'Cloud',
    author: 'Engineering Team'
  },
  {
    title: 'Zero trust security: beyond the buzzword',
    excerpt: 'Practical steps for implementing a true zero-trust architecture across your global enterprise.',
    date: 'September 15, 2026',
    category: 'Cybersecurity',
    author: 'Security Practice'
  },
  {
    title: 'The ESG imperative for modern enterprises',
    excerpt: 'How digital transformation initiatives can directly support your sustainability and ESG goals.',
    date: 'August 30, 2026',
    category: 'Sustainability',
    author: 'ESG Advisory'
  },
  {
    title: 'Responsible AI: building trust at enterprise scale',
    excerpt: 'Frameworks for ensuring fairness, transparency, and accountability in enterprise AI deployments.',
    date: 'August 15, 2026',
    category: 'AI',
    author: 'AI Ethics Board'
  },
  {
    title: 'Digital twins in manufacturing: from concept to production',
    excerpt: 'How leading manufacturers are using digital twins to optimize operations and reduce downtime.',
    date: 'July 22, 2026',
    category: 'Manufacturing',
    author: 'IoT Practice'
  },
  {
    title: 'The composable enterprise: building for agility',
    excerpt: 'Why composable architecture is the key to enterprise agility in an era of constant disruption.',
    date: 'July 10, 2026',
    category: 'Engineering',
    author: 'Architecture Team'
  },
];

const categories = ['All', 'AI', 'Cloud', 'Cybersecurity', 'Sustainability', 'Manufacturing', 'Engineering'];

export default function Blog() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="News & Insights"
        description="Thought leadership, industry analysis, and technical perspectives from our global team of experts."
        breadcrumb="Insights"
      />

      {/* Featured Article */}
      <section className="border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 min-h-[480px]">
            <div className="bg-slate-200 min-h-[300px]">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-slate-200" />
            </div>
            <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 bg-white">
              <span className="text-accent font-bold text-[12px] tracking-[0.15em] uppercase mb-5 block">{featured.tag}</span>
              <h2 className="text-[28px] md:text-[36px] font-bold text-primary leading-[1.15] mb-5 tracking-tight">{featured.title}</h2>
              <p className="text-[16px] text-muted leading-[1.7] mb-8 max-w-lg">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-[13px] text-muted font-medium mb-8">
                <span>{featured.date}</span>
                <span>•</span>
                <span>{featured.author}</span>
              </div>
              <Link to="#" className="link-arrow w-fit group text-[15px]">
                Read full article <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="border-b border-slate-200 bg-light-bg">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10 py-6">
          <div className="flex gap-3 overflow-x-auto pb-1">
            {categories.map((cat, idx) => (
              <button 
                key={idx} 
                className={`px-5 py-2.5 text-[13px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors
                  ${idx === 0 
                    ? 'bg-primary text-white' 
                    : 'bg-white text-primary border border-slate-300 hover:border-primary'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200">
            {articles.map((article, idx) => (
              <Link 
                key={idx}
                to="#"
                className="group flex flex-col p-8 md:p-10 border-b border-r border-slate-200 hover:bg-light-bg transition-colors"
              >
                <span className="text-accent font-bold text-[12px] tracking-[0.15em] uppercase mb-5 block">{article.category}</span>
                <h3 className="text-[20px] font-bold text-primary leading-[1.3] mb-4 group-hover:text-accent transition-colors tracking-tight flex-1">
                  {article.title}
                </h3>
                <p className="text-[14px] text-muted leading-[1.6] mb-6">{article.excerpt}</p>
                <div className="flex items-center gap-4 text-[12px] text-muted font-medium mt-auto">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.author}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
