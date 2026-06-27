import PageHeader from '../components/common/PageHeader';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'AI',
    description: 'From generative AI to machine learning, we build and deploy AI solutions that create tangible business value at enterprise scale.',
    link: '/ai-solutions'
  },
  {
    title: 'Application Services',
    description: 'We design, build, and manage applications that drive digital transformation and deliver exceptional user experiences.',
    link: '/services'
  },
  {
    title: 'Cloud Solutions',
    description: 'End-to-end cloud advisory, migration, and managed services across AWS, Azure, and Google Cloud.',
    link: '/services'
  },
  {
    title: 'Core Modernization',
    description: 'Transform legacy systems into agile, cloud-native platforms that accelerate innovation and reduce technical debt.',
    link: '/services'
  },
  {
    title: 'Data & Analytics',
    description: 'Unlock the value of your enterprise data with modern data platforms, advanced analytics, and predictive modeling.',
    link: '/services'
  },
  {
    title: 'Digital Experience',
    description: 'Create compelling digital experiences that engage customers and drive business outcomes across every touchpoint.',
    link: '/services'
  },
  {
    title: 'Enterprise Platform Services',
    description: 'Implementation and optimization of core enterprise platforms including SAP, Oracle, Salesforce, and ServiceNow.',
    link: '/services'
  },
  {
    title: 'IoT & Engineering',
    description: 'Connect physical assets and gather real-time insights with robust Internet of Things and edge computing solutions.',
    link: '/services'
  },
  {
    title: 'Quality Engineering & Assurance',
    description: 'End-to-end quality engineering services that ensure reliability, performance, and security across your digital ecosystem.',
    link: '/services'
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Services" 
        description="We help the world's leading companies anticipate the future — and build the capabilities they need to thrive."
        breadcrumb="Services"
      />
      
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200">
            {services.map((service, index) => (
              <Link 
                key={index} 
                to={service.link}
                className="group p-8 md:p-10 border-b border-r border-slate-200 hover:bg-light-bg transition-colors"
              >
                <h3 className="text-[22px] font-bold text-primary mb-4 group-hover:text-accent transition-colors tracking-tight">
                  {service.title}
                </h3>
                <p className="text-[15px] text-muted leading-[1.7] mb-8">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-[14px] font-bold text-primary group-hover:text-accent transition-colors uppercase tracking-wider">
                  Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1] mb-4">Ready to transform your business?</h2>
            <p className="text-slate-300 text-[17px] font-light">Our experts are ready to help you define and execute your digital strategy.</p>
          </div>
          <Link to="/contact" className="btn-primary flex-shrink-0">Contact us</Link>
        </div>
      </section>
    </div>
  );
}
