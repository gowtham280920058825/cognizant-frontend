import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const news = [
  {
    tag: 'Press Release',
    title: 'Cognizant expands strategic partnership with Microsoft to accelerate enterprise AI adoption',
    date: 'February 24, 2026'
  },
  {
    tag: 'Analyst Report',
    title: 'Cognizant named a leader in cloud services and digital transformation by major industry analyst',
    date: 'February 18, 2026'
  },
  {
    tag: 'Press Release',
    title: 'Cognizant reports strong fourth quarter and full year 2025 results, exceeding guidance',
    date: 'February 05, 2026'
  }
];

export default function NewsRow() {
  return (
    <section className="section-padding bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-accent w-2 h-2 rounded-full" />
              <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Newsroom</span>
            </div>
            <h2 className="text-[36px] md:text-[44px] font-bold text-primary leading-[1.1] tracking-tight">Latest news</h2>
          </div>
          <Link to="/blog" className="link-arrow group text-[15px]">
            All news <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-0 border-t border-slate-200">
          {news.map((item, idx) => (
            <a 
              key={idx} 
              href="#" 
              className="group flex flex-col justify-between py-8 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r border-slate-200 last:border-r-0 last:border-b-0 min-h-[220px]"
            >
              <div>
                <span className="text-accent font-bold text-[12px] tracking-[0.15em] uppercase block mb-5">
                  {item.tag}
                </span>
                <h3 className="text-[18px] font-bold text-primary leading-[1.4] group-hover:text-accent transition-colors mb-6 tracking-tight">
                  {item.title}
                </h3>
              </div>
              <span className="text-[13px] font-semibold text-muted">{item.date}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
