import PageHeader from '../components/common/PageHeader';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const aiCapabilities = [
  { title: 'Generative AI', desc: 'Deploy fine-tuned large language models tailored to your enterprise data for content generation, code assistance, and intelligent automation.' },
  { title: 'Predictive Analytics', desc: 'Leverage historical data and ML algorithms to forecast demand, optimize pricing, and anticipate maintenance needs.' },
  { title: 'Intelligent Automation', desc: 'Combine RPA with machine learning to automate high-volume cognitive tasks and free your workforce for strategic work.' },
  { title: 'AI Governance & Ethics', desc: 'Ensure your AI implementations are unbiased, transparent, and compliant with emerging global regulations.' },
  { title: 'Computer Vision', desc: 'Deploy visual AI for quality inspection, medical imaging, document processing, and real-time video analytics.' },
  { title: 'Conversational AI', desc: 'Build enterprise-grade chatbots and virtual assistants that understand context, intent, and complex business processes.' },
];

export default function AiSolutions() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="AI Solutions"
        description="From strategy to deployment, we bridge the gap between artificial intelligence and tangible business impact."
        breadcrumb="AI Solutions"
      />

      {/* Value Prop */}
      <section className="section-padding border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="bg-accent w-2 h-2 rounded-full" />
                <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">The AI Advantage</span>
              </div>
              <h2 className="text-[32px] md:text-[40px] font-bold text-primary mb-8 tracking-tight leading-[1.1]">
                AI is no longer an experiment — it's a core driver of competitive advantage
              </h2>
              <p className="text-[17px] text-muted leading-[1.7] mb-6">
                We help organizations cut through the hype and implement AI solutions that deliver measurable ROI. Our approach combines deep technical expertise with industry-specific knowledge to ensure every AI initiative drives real business outcomes.
              </p>
              <p className="text-[17px] text-muted leading-[1.7]">
                From pilot to production, we provide end-to-end support — including data strategy, model development, MLOps, and ongoing optimization.
              </p>
            </div>
            <div className="space-y-5">
              <div className="bg-primary text-white p-10">
                <div className="text-[13px] text-accent font-bold uppercase tracking-[0.15em] mb-6">By the numbers</div>
                <div className="space-y-6">
                  <div className="border-b border-white/10 pb-6">
                    <div className="text-[48px] font-bold leading-none mb-1 text-accent">30%</div>
                    <div className="text-[14px] text-slate-300 font-medium">Average reduction in operational costs through intelligent automation</div>
                  </div>
                  <div className="border-b border-white/10 pb-6">
                    <div className="text-[48px] font-bold leading-none mb-1 text-accent">3x</div>
                    <div className="text-[14px] text-slate-300 font-medium">Faster decision-making with real-time predictive analytics</div>
                  </div>
                  <div>
                    <div className="text-[48px] font-bold leading-none mb-1 text-accent">94%</div>
                    <div className="text-[14px] text-slate-300 font-medium">Model accuracy across deployed enterprise AI solutions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-accent w-2 h-2 rounded-full" />
              <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Capabilities</span>
            </div>
            <h2 className="text-[32px] md:text-[40px] font-bold text-primary tracking-tight leading-[1.1]">Core AI capabilities</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200">
            {aiCapabilities.map((cap, idx) => (
              <div key={idx} className="p-8 md:p-10 border-b border-r border-slate-200 hover:bg-light-bg transition-colors group">
                <h3 className="text-[20px] font-bold text-primary mb-4 tracking-tight group-hover:text-accent transition-colors">{cap.title}</h3>
                <p className="text-[14px] text-muted leading-[1.7]">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1] mb-4">Ready to build AI that matters?</h2>
            <p className="text-slate-300 text-[17px] font-light">Let's discuss how purpose-built AI can transform your business.</p>
          </div>
          <Link to="/contact" className="btn-primary flex-shrink-0">Contact us</Link>
        </div>
      </section>
    </div>
  );
}
