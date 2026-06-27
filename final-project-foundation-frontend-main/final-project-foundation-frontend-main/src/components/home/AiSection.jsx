import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Bot, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Bot,
    title: 'Generative AI Integration',
    description: 'Embed advanced large language models into your workflows to automate complex cognitive tasks and generate novel solutions.'
  },
  {
    icon: LineChart,
    title: 'Predictive Analytics',
    description: 'Leverage historical data and machine learning algorithms to forecast trends, optimize supply chains, and anticipate customer needs.'
  },
];

export default function AiSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative" ref={ref}>
      {/* Decorative background */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-medium text-cyan-400 mb-6 backdrop-blur-md">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Enterprise</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Unlock the full potential of Artificial Intelligence
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Transform your business operations with our cutting-edge AI solutions. We help enterprises navigate the complexities of AI adoption, from strategy and governance to deployment and scaling.
              </p>
              
              <div className="space-y-8 mb-10">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 mt-1 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/5">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                        <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link 
                to="/ai-solutions" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary bg-white rounded-full hover:bg-slate-100 transition-colors"
              >
                Discover AI Solutions
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] rounded-3xl overflow-hidden bg-slate-900 shadow-2xl p-8 flex flex-col justify-between"
          >
            {/* Abstract visual representation of AI processing */}
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent z-0" />
            
            <div className="relative z-10 space-y-4">
               {/* Mock Data Streams */}
               {[70, 45, 90, 60, 85].map((width, idx) => (
                 <div key={idx} className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={isInView ? { width: `${width}%` } : { width: 0 }}
                     transition={{ duration: 1.5, delay: 0.5 + (idx * 0.2), ease: "easeOut" }}
                     className="h-full bg-gradient-to-r from-secondary to-cyan-400"
                   />
                 </div>
               ))}
            </div>

            <div className="relative z-10 mt-auto pt-8 border-t border-white/10">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Processing Capacity</span>
                <span className="text-cyan-400 font-mono">99.9%</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-400 mt-2">
                <span>Model Accuracy</span>
                <span className="text-cyan-400 font-mono">94.2%</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
