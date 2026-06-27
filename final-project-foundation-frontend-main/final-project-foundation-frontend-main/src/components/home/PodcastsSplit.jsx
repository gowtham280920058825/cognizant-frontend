import { Play, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const episodes = [
  { title: 'The AI Advantage: How enterprises are scaling AI', duration: '28 min' },
  { title: 'Digital Engineering in 2026: Trends and predictions', duration: '34 min' },
  { title: 'Cloud-native transformation: Lessons from the field', duration: '22 min' },
];

export default function PodcastsSplit() {
  return (
    <section className="bg-light-bg">
      <div className="grid lg:grid-cols-2 min-h-[560px]">
        {/* Image Side */}
        <div 
          className="min-h-[360px] lg:min-h-full bg-cover bg-center relative"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop)` }}
        >
          <div className="absolute inset-0 bg-primary/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 bg-accent hover:bg-accent-hover transition-colors flex items-center justify-center">
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            </button>
          </div>
        </div>
        
        {/* Content Side */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 xl:px-24 py-20 bg-white">
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="bg-accent w-2 h-2 rounded-full" />
            <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Podcasts</span>
          </div>
          <h2 className="text-[36px] md:text-[44px] font-bold text-primary leading-[1.1] mb-6 tracking-tight">
            Hear from expert voices
          </h2>
          <p className="text-[17px] text-muted mb-10 leading-[1.7] max-w-[480px]">
            Explore the trends and technologies shaping the future of enterprise through conversations with industry leaders.
          </p>
          
          {/* Episode List */}
          <div className="space-y-0 mb-10 border-t border-slate-200">
            {episodes.map((ep, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="flex items-center gap-4 py-5 border-b border-slate-200 group"
              >
                <div className="w-10 h-10 bg-light-bg group-hover:bg-accent flex items-center justify-center flex-shrink-0 transition-colors">
                  <Play className="w-4 h-4 text-primary group-hover:text-white transition-colors" fill="currentColor" />
                </div>
                <div className="flex-1">
                  <span className="text-[15px] font-bold text-primary group-hover:text-accent transition-colors block leading-snug">
                    {ep.title}
                  </span>
                </div>
                <span className="text-[13px] text-muted font-medium flex-shrink-0">{ep.duration}</span>
              </a>
            ))}
          </div>

          <Link to="/blog" className="link-arrow w-fit group text-[15px]">
            View all episodes <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
