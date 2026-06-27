import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white py-24">
      <div className="text-center px-6 max-w-lg">
        <div className="text-[120px] md:text-[180px] font-black text-slate-100 leading-none mb-0">404</div>
        <h1 className="text-[32px] md:text-[40px] font-bold text-primary mb-6 tracking-tight -mt-8 relative z-10">Page not found</h1>
        <p className="text-[17px] text-muted mb-10 leading-[1.7]">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className="btn-primary">
          Return to homepage
        </Link>
      </div>
    </div>
  );
}
