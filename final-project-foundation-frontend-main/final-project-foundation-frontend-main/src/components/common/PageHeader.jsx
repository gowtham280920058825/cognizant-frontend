import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PageHeader({ title, description, breadcrumb = null }) {
  return (
    <div className="relative bg-primary text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 xl:px-10 pt-32 pb-20">
        {breadcrumb && (
          <nav className="flex items-center gap-2 text-[13px] text-slate-400 font-medium mb-8">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">{breadcrumb}</span>
          </nav>
        )}
        <h1 className="text-[40px] md:text-[52px] lg:text-[60px] font-bold leading-[1.08] tracking-tight mb-6 max-w-[800px]">
          {title}
        </h1>
        {description && (
          <p className="text-[18px] md:text-[20px] text-slate-300 font-light leading-[1.6] max-w-[640px]">
            {description}
          </p>
        )}
      </div>
      {/* Accent bar at bottom */}
      <div className="h-1 bg-accent" />
    </div>
  );
}
