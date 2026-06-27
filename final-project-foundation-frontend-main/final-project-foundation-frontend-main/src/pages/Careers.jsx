import PageHeader from '../components/common/PageHeader';
import { ArrowRight, MapPin, Briefcase, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const jobs = [
  { title: 'Senior Cloud Architect', dept: 'Cloud Solutions', location: 'New York, NY', type: 'Full-time' },
  { title: 'AI/ML Lead Engineer', dept: 'AI & Data', location: 'San Francisco, CA', type: 'Full-time' },
  { title: 'Cybersecurity Consultant', dept: 'Security Services', location: 'London, UK', type: 'Full-time' },
  { title: 'Enterprise Agile Coach', dept: 'Consulting', location: 'Remote — US', type: 'Contract' },
  { title: 'Data Platform Engineer', dept: 'Data & Analytics', location: 'Bangalore, India', type: 'Full-time' },
  { title: 'SAP S/4HANA Functional Lead', dept: 'Enterprise Platforms', location: 'Dallas, TX', type: 'Full-time' },
];

const benefits = [
  { title: 'Continuous Learning', desc: 'Access to thousands of courses, certifications, and internal mobility programs.' },
  { title: 'Health & Wellbeing', desc: 'Comprehensive medical, dental, and mental health support for you and your family.' },
  { title: 'Global Impact', desc: 'Work on projects that touch millions of lives across diverse industries and geographies.' },
  { title: 'Inclusive Culture', desc: 'A workplace where diverse perspectives are celebrated, valued, and essential.' },
];

export default function Careers() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredJobs = jobs.filter(j => 
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Careers at Cognizant"
        description="Join a global team of builders, innovators, and problem-solvers shaping the future of enterprise technology."
        breadcrumb="Careers"
      />

      {/* Why Cognizant */}
      <section className="section-padding border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="max-w-[680px] mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-accent w-2 h-2 rounded-full" />
              <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Why Cognizant</span>
            </div>
            <h2 className="text-[32px] md:text-[40px] font-bold text-primary mb-6 tracking-tight leading-[1.1]">Shape the future of enterprise technology</h2>
            <p className="text-[17px] text-muted leading-[1.7]">
              At Cognizant, you'll work on mission-critical projects for some of the world's most recognized brands, using cutting-edge technologies to solve complex challenges.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-slate-200">
            {benefits.map((b, idx) => (
              <div key={idx} className="p-8 border-b border-r border-slate-200">
                <h3 className="text-[18px] font-bold text-primary mb-3 tracking-tight">{b.title}</h3>
                <p className="text-[14px] text-muted leading-[1.6]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="bg-accent w-2 h-2 rounded-full" />
                <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Open Roles</span>
              </div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-primary tracking-tight leading-[1.1]">Find your role</h2>
            </div>
            <div className="flex items-center gap-2 border-b-2 border-primary pb-1 w-full md:w-80">
              <Search className="w-5 h-5 text-muted flex-shrink-0" />
              <input 
                type="text"
                placeholder="Search by title, department, or location"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent outline-none text-[15px] w-full font-medium placeholder:text-slate-400"
              />
            </div>
          </div>
          
          <div className="border-t border-slate-200">
            {filteredJobs.map((job, idx) => (
              <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 border-b border-slate-200 group">
                <div>
                  <h3 className="text-[18px] font-bold text-primary group-hover:text-accent transition-colors tracking-tight mb-2">{job.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-[13px] text-muted font-medium">
                    <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {job.dept}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                    <span className="bg-light-bg px-3 py-0.5 text-[12px] font-bold uppercase tracking-wider">{job.type}</span>
                  </div>
                </div>
                <button className="btn-primary text-[13px] px-6 py-3 flex-shrink-0 w-fit">
                  Apply now
                </button>
              </div>
            ))}
            {filteredJobs.length === 0 && (
              <div className="py-16 text-center text-muted">
                <p className="text-[17px]">No roles found matching "{searchTerm}". Try a different search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Join Talent Network CTA */}
      <section className="bg-primary text-white">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1] mb-4">Don't see the right fit?</h2>
            <p className="text-slate-300 text-[17px] font-light">Join our talent network and we'll notify you when a role that matches your skills becomes available.</p>
          </div>
          <Link to="/contact" className="btn-primary flex-shrink-0">Join talent network</Link>
        </div>
      </section>
    </div>
  );
}
