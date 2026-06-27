import PageHeader from '../components/common/PageHeader';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const offices = [
  { city: 'Teaneck, NJ (Global HQ)', address: '300 Frank W. Burr Blvd\nTeaneck, NJ 07666\nUnited States' },
  { city: 'London', address: '1 Kingdom Street\nPaddington Central\nLondon, W2 6BD\nUnited Kingdom' },
  { city: 'Chennai', address: 'MEPZ Special Economic Zone\nTambaram, Chennai 600 045\nIndia' },
];

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm();

 const onSubmit = async (data) => {
  try {

    const response = await axios.post(
      "http://localhost:5000/contact",
      data
    );

    alert(response.data.message);

  } catch (error) {

    console.error(error);

    alert("Failed to submit form");

  }
};

  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Contact us"
        description="Ready to learn how Cognizant can help your business? Get in touch with our team."
        breadcrumb="Contact"
      />

      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 xl:px-10">
          <div className="grid lg:grid-cols-5 gap-16">
            
            {/* Form - takes 3 cols */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="bg-accent w-2 h-2 rounded-full" />
                <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Business Inquiry</span>
              </div>
              <h2 className="text-[28px] md:text-[36px] font-bold text-primary mb-4 tracking-tight leading-[1.1]">Send us a message</h2>
              <p className="text-[16px] text-muted mb-10 max-w-lg">Please complete the form below and a representative will get back to you within one business day.</p>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">First Name *</label>
                    <input 
                      {...register("firstName", { required: true })} 
                      className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent"
                    />
                    {errors.firstName && <span className="text-red-500 text-[12px] mt-1 block font-medium">Required field</span>}
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">Last Name *</label>
                    <input 
                      {...register("lastName", { required: true })} 
                      className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">Business Email *</label>
                  <input 
                    type="email"
                    {...register("email", { required: true })} 
                    className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent"
                  />
                  {errors.email && <span className="text-red-500 text-[12px] mt-1 block font-medium">Required field</span>}
                </div>
                
                <div>
                  <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">Company</label>
                  <input 
                    {...register("company")} 
                    className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">Inquiry Type</label>
                  <select 
                    {...register("inquiryType")} 
                    className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent appearance-none cursor-pointer"
                  >
                    <option value="services">Request for Services</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="careers">Careers</option>
                    <option value="media">Media Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-[13px] font-bold text-primary mb-2 uppercase tracking-wider">Message *</label>
                  <textarea 
                    {...register("message", { required: true })} 
                    rows={4}
                    className="w-full px-0 py-3 border-0 border-b-2 border-slate-300 focus:border-accent outline-none transition-colors text-[16px] bg-transparent resize-none"
                  ></textarea>
                  {errors.message && <span className="text-red-500 text-[12px] mt-1 block font-medium">Required field</span>}
                </div>

                <div className="pt-4">
                  <button type="submit" className="btn-primary">
                    Submit inquiry
                  </button>
                </div>
              </form>
            </div>

            {/* Offices - takes 2 cols */}
            <div className="lg:col-span-2">
              <div className="bg-light-bg p-8 md:p-10 border border-slate-200 mb-8">
                <div className="inline-flex items-center gap-2 mb-6">
                  <span className="bg-accent w-2 h-2 rounded-full" />
                  <span className="text-accent font-bold text-[13px] tracking-[0.15em] uppercase">Global Offices</span>
                </div>
                <div className="space-y-8">
                  {offices.map((office, idx) => (
                    <div key={idx} className="border-b border-slate-200 last:border-b-0 pb-6 last:pb-0">
                      <h3 className="text-[16px] font-bold text-primary mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                        {office.city}
                      </h3>
                      <p className="text-[14px] text-muted leading-[1.7] ml-6 whitespace-pre-line">{office.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary text-white p-8 md:p-10">
                <h3 className="text-[20px] font-bold mb-6 tracking-tight">General inquiries</h3>
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-slate-400 font-bold uppercase tracking-wider mb-1">Phone</p>
                      <p className="text-[16px] font-semibold">+1 (201) 801-0233</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-slate-400 font-bold uppercase tracking-wider mb-1">Email</p>
                      <p className="text-[16px] font-semibold">inquiry@cognizant.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
