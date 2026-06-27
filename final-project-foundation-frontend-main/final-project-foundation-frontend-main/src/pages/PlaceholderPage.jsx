import { useLocation } from 'react-router-dom';

export default function PlaceholderPage() {
  const location = useLocation();
  const path = location.pathname === '/' ? 'Home' : location.pathname.substring(1).replace('-', ' ');
  const pageName = path.charAt(0).toUpperCase() + path.slice(1);
  
  return (
    <div className="min-h-[70vh] pt-32 pb-24 bg-slate-50 flex flex-col items-center justify-center text-center px-4">
      <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 max-w-lg w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 capitalize">{pageName}</h1>
        <p className="text-slate-500 mb-8">This page is currently under construction in this phase.</p>
      </div>
    </div>
  );
}
