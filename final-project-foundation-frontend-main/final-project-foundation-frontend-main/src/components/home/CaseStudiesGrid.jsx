import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const cases = [
  {
    title: 'Transforming digital banking for millions of customers worldwide',
    category: 'Banking & Financial Services',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    link: '/industries'
  },
  {
    title: 'Accelerating drug discovery with AI-powered research platforms',
    category: 'Healthcare & Life Sciences',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
    link: '/industries'
  },
  {
    title: 'Building smart factories with IoT and predictive maintenance',
    category: 'Manufacturing',
    image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=800&auto=format&fit=crop',
    link: '/industries'
  },
  {
    title: 'Reimagining the omnichannel retail experience with data',
    category: 'Retail & Consumer Goods',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
    link: '/industries'
  }
];

export default function CaseStudiesGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-accent w-2 h-2 rounded-full" />
              <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Client Success</span>
            </div>
            <h2 className="text-[36px] md:text-[44px] font-bold text-primary leading-[1.1] tracking-tight">Driven by impact</h2>
          </div>
          <Link to="/industries" className="link-arrow group text-[15px]">
            View all case studies <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 gap-5">
          {cases.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.link} 
              className="group relative block overflow-hidden h-[380px] md:h-[440px]"
            >
              {/* Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <span className="text-accent font-bold text-[12px] tracking-[0.15em] uppercase block mb-4">
                  {item.category}
                </span>
                <h3 className="text-[22px] md:text-[26px] font-bold text-white leading-[1.2] mb-6 max-w-[440px] tracking-tight">
                  {item.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-[14px] font-bold text-white group-hover:text-accent transition-colors uppercase tracking-wider">
                  Read the story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
