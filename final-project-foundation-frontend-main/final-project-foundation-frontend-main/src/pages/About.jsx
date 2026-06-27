import PageHeader from '../components/common/PageHeader';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const leaders = [
  { name: 'Ravi Kumar S', role: 'Chief Executive Officer', desc: 'Seasoned technology executive with over 25 years of experience leading global enterprise transformation.' },
  { name: 'Jatin Dalal', role: 'Chief Financial Officer', desc: 'Driving financial strategy, capital allocation, and sustainable growth across all business segments.' },
  { name: 'Surya Gummadi', role: 'President, Americas', desc: 'Leading our largest market with a focus on client partnerships and strategic account growth.' },
];

const values = [
  { title: 'Start with a point of view', desc: 'We bring informed perspectives to every client engagement, rooted in deep expertise.' },
  { title: 'Seek data, build knowledge', desc: 'Data-driven decision making is at the core of everything we do.' },
  { title: 'Always strive, never settle', desc: 'We continuously push boundaries to deliver excellence.' },
  { title: 'Work as one', desc: 'Collaboration across teams, geographies, and disciplines to create unified solutions.' },
  { title: 'Create conditions for everyone to thrive', desc: 'We invest in our people and foster an inclusive culture.' },
  { title: 'Do the right thing, the right way', desc: 'Uncompromising integrity and ethics in every engagement.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="About Cognizant"
        description="We engineer modern businesses to improve everyday life."
        breadcrumb="About"
      />

      {/* Who We Are */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="bg-accent w-2 h-2 rounded-full" />
                <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Who We Are</span>
              </div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-primary mb-8 tracking-tight leading-[1.1]">
                One of the world's leading professional services companies
              </h2>
              <p className="text-[17px] text-muted leading-[1.7] mb-6">
                Cognizant (Nasdaq: CTSH) engineers modern businesses. We help our clients modernize technology, reimagine processes and transform experiences so they can stay ahead in our fast-changing world.
              </p>
              <p className="text-[17px] text-muted leading-[1.7] mb-10">
                Together, we're improving everyday life. See how at cognizant.com or follow us on LinkedIn, Twitter, Instagram, and Facebook.
              </p>
              <Link to="/contact" className="btn-primary">
                Get in touch
              </Link>
            </div>
            <div className="space-y-6">
              <div className="bg-primary text-white p-10">
                <div className="text-[56px] font-bold text-accent leading-none mb-2">370K+</div>
                <div className="text-[15px] font-semibold text-slate-300 uppercase tracking-wider">Associates worldwide</div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-light-bg p-8 border border-slate-200">
                  <div className="text-[40px] font-bold text-primary leading-none mb-2">$19.4B</div>
                  <div className="text-[13px] font-semibold text-muted uppercase tracking-wider">Revenue (2024)</div>
                </div>
                <div className="bg-light-bg p-8 border border-slate-200">
                  <div className="text-[40px] font-bold text-primary leading-none mb-2">46</div>
                  <div className="text-[13px] font-semibold text-muted uppercase tracking-wider">Countries served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-light-bg border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-accent w-2 h-2 rounded-full" />
              <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Our Values</span>
            </div>
            <h2 className="text-[32px] md:text-[40px] font-bold text-primary tracking-tight leading-[1.1]">What drives us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200">
            {values.map((val, idx) => (
              <div key={idx} className="p-8 md:p-10 border-b border-r border-slate-200 bg-white">
                <h3 className="text-[20px] font-bold text-primary mb-3 tracking-tight">{val.title}</h3>
                <p className="text-[15px] text-muted leading-[1.7]">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="bg-accent w-2 h-2 rounded-full" />
                <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Leadership</span>
              </div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-primary tracking-tight leading-[1.1]">Executive team</h2>
            </div>
            <Link to="/about" className="link-arrow group text-[15px]">
              View full leadership team <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {leaders.map((leader, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[4/5] bg-slate-200 mb-6 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300" />
                </div>
                <h3 className="text-[20px] font-bold text-primary mb-1 tracking-tight">{leader.name}</h3>
                <p className="text-accent font-bold text-[14px] mb-3 uppercase tracking-wider">{leader.role}</p>
                <p className="text-[14px] text-muted leading-[1.6]">{leader.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
