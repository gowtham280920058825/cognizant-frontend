import { Link } from 'react-router-dom';

export default function BrandStatement() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-[1100px] mx-auto px-6 xl:px-10 text-center">
        <h2 className="text-[28px] md:text-[38px] lg:text-[48px] font-light leading-[1.3] text-slate-800 tracking-tight">
          Cognizant helps companies modernize{' '}
          <Link to="/services" className="font-bold text-primary border-b-[3px] border-accent hover:text-accent transition-colors">technology</Link>,{' '}
          reimagine{' '}
          <Link to="/services" className="font-bold text-primary border-b-[3px] border-accent hover:text-accent transition-colors">processes</Link>{' '}
          and transform{' '}
          <Link to="/services" className="font-bold text-primary border-b-[3px] border-accent hover:text-accent transition-colors">experiences</Link>{' '}
          so they stay ahead in a fast-changing world.
        </h2>
      </div>
    </section>
  );
}
