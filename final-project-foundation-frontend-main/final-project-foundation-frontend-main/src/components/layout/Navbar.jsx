import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Globe, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { 
    name: 'Industries', 
    path: '/industries',
    megaMenu: [
      { name: 'Banking', path: '/industries' },
      { name: 'Capital Markets', path: '/industries' },
      { name: 'Communications, Media & Technology', path: '/industries' },
      { name: 'Education', path: '/industries' },
      { name: 'Healthcare', path: '/industries' },
      { name: 'Insurance', path: '/industries' },
      { name: 'Life Sciences', path: '/industries' },
      { name: 'Manufacturing', path: '/industries' },
      { name: 'Oil & Gas', path: '/industries' },
      { name: 'Retail & Consumer Goods', path: '/industries' },
      { name: 'Travel & Hospitality', path: '/industries' },
      { name: 'Utilities', path: '/industries' },
    ]
  },
  { 
    name: 'Services', 
    path: '/services',
    megaMenu: [
      { name: 'AI', path: '/ai-solutions' },
      { name: 'Application Services', path: '/services' },
      { name: 'Business Process Services', path: '/services' },
      { name: 'Cloud Solutions', path: '/services' },
      { name: 'Core Modernization', path: '/services' },
      { name: 'Data & Analytics', path: '/services' },
      { name: 'Digital Experience', path: '/services' },
      { name: 'Enterprise Platform Services', path: '/services' },
      { name: 'IoT & Engineering', path: '/services' },
      { name: 'Quality Engineering & Assurance', path: '/services' },
      { name: 'Sustainability Services', path: '/sustainability' },
    ]
  },
  { name: 'Insights', path: '/blog' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
    setSearchOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="w-full relative z-50">
        {/* Top Utility Bar */}
        <div className="hidden lg:block bg-white border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
            <div className="flex justify-end items-center h-10 gap-6 text-[13px] font-semibold text-slate-600">
              <Link to="/careers" className="hover:text-primary transition-colors">Careers</Link>
              <Link to="/blog" className="hover:text-primary transition-colors">News</Link>
              <Link to="/sustainability" className="hover:text-primary transition-colors">Sustainability</Link>
              <Link to="/investors" className="hover:text-primary transition-colors">Investors</Link>
              <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Globe className="w-4 h-4" />
                <span>US–EN</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="bg-white border-b border-slate-200 relative">
          <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
            <div className="flex items-center justify-between h-[72px]">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-0 flex-shrink-0">
                <svg width="32" height="32" viewBox="0 0 32 32" className="text-primary">
                  <circle cx="16" cy="16" r="14" fill="currentColor" />
                  <circle cx="16" cy="16" r="6" fill="#00b140" />
                </svg>
                <span className="text-[26px] font-extrabold text-primary ml-2 tracking-tight">Cognizant</span>
              </Link>

              {/* Desktop Links */}
              <nav className="hidden lg:flex items-center gap-0 h-full ml-10">
                {navLinks.map((link) => (
                  <div 
                    key={link.name} 
                    className="relative h-full flex items-center"
                    onMouseEnter={() => link.megaMenu && setActiveMenu(link.name)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1 px-5 h-full text-[15px] font-bold transition-colors border-b-[3px] border-transparent hover:border-accent
                        ${location.pathname === link.path ? 'border-accent text-primary' : 'text-primary'}
                      `}
                    >
                      {link.name}
                      {link.megaMenu && <ChevronDown className="w-4 h-4 ml-0.5" />}
                    </Link>

                    {/* Mega Menu Dropdown */}
                    {link.megaMenu && activeMenu === link.name && (
                      <div 
                        className="absolute top-full left-0 bg-white shadow-2xl border-t-[3px] border-accent min-w-[320px] py-4 z-50"
                      >
                        {link.megaMenu.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="block px-6 py-3 text-[15px] font-medium text-slate-700 hover:bg-light-bg hover:text-primary transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                        <div className="border-t border-slate-200 mt-2 pt-4 px-6">
                          <Link to={link.path} className="text-[14px] font-bold text-primary hover:text-accent flex items-center gap-1">
                            View all {link.name.toLowerCase()} <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Right Side */}
              <div className="flex items-center gap-3">
                {/* Desktop Search */}
                <div className="hidden lg:flex items-center">
                  {searchOpen ? (
                    <div className="flex items-center border-b-2 border-primary pb-1">
                      <input 
                        type="text"
                        autoFocus
                        placeholder="What are you looking for?"
                        className="bg-transparent outline-none text-sm w-56 font-medium placeholder:text-slate-400"
                      />
                      <button onClick={() => setSearchOpen(false)}>
                        <X className="w-5 h-5 text-slate-500 hover:text-primary" />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setSearchOpen(true)} 
                      className="p-2 hover:bg-light-bg rounded transition-colors"
                      aria-label="Search"
                    >
                      <Search className="w-5 h-5 text-primary" />
                    </button>
                  )}
                </div>

                {/* Mobile menu button */}
                <button 
                  className="lg:hidden p-2 text-primary" 
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle menu"
                >
                  {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto pt-20"
          >
            <button 
              className="absolute top-6 right-6 p-2"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-6 h-6 text-primary" />
            </button>
            <div className="px-6 py-8 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-slate-100">
                  <Link
                    to={link.path}
                    className="block py-5 text-xl font-bold text-primary"
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
              <div className="pt-8 space-y-4 border-t border-slate-200">
                <Link to="/careers" className="block text-[15px] font-semibold text-slate-600">Careers</Link>
                <Link to="/blog" className="block text-[15px] font-semibold text-slate-600">News</Link>
                <Link to="/investors" className="block text-[15px] font-semibold text-slate-600">Investors</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
