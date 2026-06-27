import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

const footerCols = [
  {
    title: 'Industries',
    links: [
      { name: 'Banking', path: '/industries' },
      { name: 'Capital Markets', path: '/industries' },
      { name: 'Communications, Media & Technology', path: '/industries' },
      { name: 'Education', path: '/industries' },
      { name: 'Healthcare', path: '/industries' },
      { name: 'Insurance', path: '/industries' },
      { name: 'Life Sciences', path: '/industries' },
      { name: 'Manufacturing', path: '/industries' },
      { name: 'Retail & Consumer Goods', path: '/industries' },
    ]
  },
  {
    title: 'Services',
    links: [
      { name: 'AI', path: '/ai-solutions' },
      { name: 'Application Services', path: '/services' },
      { name: 'Cloud Solutions', path: '/services' },
      { name: 'Core Modernization', path: '/services' },
      { name: 'Data & Analytics', path: '/services' },
      { name: 'Digital Experience', path: '/services' },
      { name: 'Enterprise Platform Services', path: '/services' },
      { name: 'IoT & Engineering', path: '/services' },
      { name: 'Sustainability Services', path: '/sustainability' },
    ]
  },
  {
    title: 'About Cognizant',
    links: [
      { name: 'Who we are', path: '/about' },
      { name: 'Leadership', path: '/about' },
      { name: 'ESG', path: '/sustainability' },
      { name: 'Investors', path: '/investors' },
      { name: 'News', path: '/blog' },
      { name: 'Careers', path: '/careers' },
      { name: 'Events', path: '/blog' },
      { name: 'Contact us', path: '/contact' },
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* Pre-footer CTA Banner */}
      <div className="bg-[#000040] border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1]">Take the first step</h2>
            <p className="text-slate-400 text-[16px] mt-3 font-light">Serving clients in 46 countries, we help businesses transform for the future.</p>
          </div>
          <Link to="/contact" className="btn-primary flex-shrink-0">
            Contact us
          </Link>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-[1400px] mx-auto px-6 xl:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {footerCols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[15px] font-bold mb-7 uppercase tracking-wider">{col.title}</h4>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Social & Region */}
          <div>
            <h4 className="text-[15px] font-bold mb-7 uppercase tracking-wider">Follow us</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-3 mb-10">
              <a href="#" className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">LinkedIn</a>
              <a href="#" className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">Twitter</a>
              <a href="#" className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">Facebook</a>
              <a href="#" className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">Instagram</a>
              <a href="#" className="text-[14px] text-slate-400 hover:text-accent transition-colors font-medium">YouTube</a>
            </div>
            
            <div className="flex items-center gap-2.5 text-slate-300">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="text-[14px] font-bold">Worldwide</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-slate-500">
            &copy; {new Date().getFullYear()} Cognizant, all rights reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-[13px] font-semibold text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            <a href="#" className="hover:text-white transition-colors">Terms of use</a>
            <a href="#" className="hover:text-white transition-colors">Privacy notice</a>
            <a href="#" className="hover:text-white transition-colors">Cookie notice</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
