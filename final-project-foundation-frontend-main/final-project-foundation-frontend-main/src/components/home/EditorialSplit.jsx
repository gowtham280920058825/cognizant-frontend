import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EditorialSplit() {
  return (
    <section className="bg-primary text-white">
      <div className="grid lg:grid-cols-2 min-h-[560px]">
        {/* Text Side */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 xl:px-28 py-20">
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="bg-accent w-2 h-2 rounded-full" />
            <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Featured Insight</span>
          </div>
          <h2 className="text-[36px] md:text-[44px] font-bold leading-[1.1] mb-6 tracking-tight">
            New work, new world 2026
          </h2>
          <p className="text-[18px] text-slate-300 font-light mb-10 leading-[1.7] max-w-[520px]">
            93% of jobs could be reshaped in some way by AI — years ahead of schedule. Here's how organizations can adapt, upskill their workforce, and thrive in the era of generative intelligence.
          </p>
          <Link to="/blog" className="link-arrow-white w-fit group">
            Read the full report <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {/* Image Side */}
        <div 
          className="min-h-[400px] lg:min-h-full bg-cover bg-center"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop)` }}
        />
      </div>
    </section>
  );
}
