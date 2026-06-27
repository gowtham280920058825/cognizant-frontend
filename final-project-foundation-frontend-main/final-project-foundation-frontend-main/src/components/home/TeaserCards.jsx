import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const teasers = [
  { label: 'Read the 2025 Annual Report', link: '/about' },
  { label: 'Explore our AI capabilities', link: '/ai-solutions' },
  { label: 'See client success stories', link: '/industries' },
  { label: 'Join our global team', link: '/careers' },
];

export default function TeaserCards() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4">
          {teasers.map((teaser, idx) => (
            <Link 
              key={idx} 
              to={teaser.link}
              className="flex items-center justify-between px-6 xl:px-8 py-7 border-r border-slate-200 last:border-r-0 border-b md:border-b-0 last:border-b-0 group hover:bg-light-bg transition-colors"
            >
              <span className="text-[15px] font-bold text-primary leading-snug pr-4">{teaser.label}</span>
              <ArrowRight className="w-5 h-5 text-accent flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
