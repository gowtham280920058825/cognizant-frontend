import PageHeader from '../components/common/PageHeader';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
  { name: 'Banking', desc: 'Modernize legacy core banking systems, manage regulatory risk, and deliver exceptional digital-first customer experiences.' },
  { name: 'Capital Markets', desc: 'Optimize trading platforms, enhance risk analytics, and build next-generation wealth management solutions.' },
  { name: 'Communications, Media & Technology', desc: 'Monetize new digital services, transform subscriber experiences, and manage network evolution.' },
  { name: 'Education', desc: 'Build connected campuses, personalize learning journeys, and modernize administrative systems.' },
  { name: 'Healthcare', desc: 'Accelerate digital health adoption, improve patient outcomes, and streamline regulatory compliance at scale.' },
  { name: 'Insurance', desc: 'Transform underwriting with AI, enhance claims processing, and create personalized policyholder experiences.' },
  { name: 'Life Sciences', desc: 'Accelerate drug discovery, optimize clinical trials, and enhance pharmacovigilance with advanced analytics.' },
  { name: 'Manufacturing', desc: 'Embrace Industry 4.0 with smart factories, predictive maintenance, and connected supply chain solutions.' },
  { name: 'Retail & Consumer Goods', desc: 'Create seamless omnichannel experiences, optimize supply chains, and drive hyper-personalization with AI.' },
  { name: 'Travel & Hospitality', desc: 'Reimagine guest experiences, optimize revenue management, and build loyalty through digital engagement.' },
];

export default function Industries() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Industries" 
        description="Deep domain expertise tailored to the unique challenges and opportunities of your sector."
        breadcrumb="Industries"
      />

      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="max-w-[680px] mb-16">
            <h2 className="text-[32px] md:text-[40px] font-bold text-primary mb-6 tracking-tight">Industry-specific solutions</h2>
            <p className="text-[17px] text-muted leading-[1.7]">
              We combine deep sectoral knowledge with technical expertise to deliver solutions that drive immediate and sustainable business value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-slate-200">
            {industries.map((ind, idx) => (
              <Link 
                key={idx}
                to="/industries"
                className="group flex gap-6 p-8 md:p-10 border-b border-r border-slate-200 hover:bg-light-bg transition-colors items-start"
              >
                <span className="text-[48px] font-extralight text-slate-200 leading-none flex-shrink-0 w-16 group-hover:text-accent transition-colors">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[22px] font-bold text-primary mb-3 group-hover:text-accent transition-colors tracking-tight">{ind.name}</h3>
                  <p className="text-[15px] text-muted leading-[1.7] mb-6">{ind.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[14px] font-bold text-primary group-hover:text-accent transition-colors uppercase tracking-wider">
                    Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
