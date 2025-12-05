import React, { useState } from 'react';
import { Phone, ChevronDown } from 'lucide-react';
import { PHONE_NUMBER, EnrollmentFormData } from '../types';
import WhatsAppIcon from './WhatsAppIcon';

const EnrollmentForm: React.FC = () => {
  const [formData, setFormData] = useState<EnrollmentFormData>({
    fullName: '',
    phone: '',
    batch: 'Not Selected',
    message: ''
  });

  const defaultWhatsappMessage = "I need more details about classes";
  const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(defaultWhatsappMessage)}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the message with proper line breaks
    const messageBody = `*New Enrollment Request*\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phone}\n*Batch:* ${formData.batch}\n*Message:* ${formData.message}`;
    
    // Encode the entire message for the URL
    const submissionLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(messageBody)}`;
    
    window.open(submissionLink, '_blank');
  };

  return (
    <section id="enrollment" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Get Started Today</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">Join the movement and speak English with confidence</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Form Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Enrollment Form</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Fill out the form and we'll get in touch</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  name="fullName"
                  id="fullName"
                  required 
                  placeholder="Enter your full name" 
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-slate-400 dark:placeholder-slate-600"
                />
              </div>
              
              {/* Email field removed */}

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
                <input 
                  type="tel" 
                  name="phone"
                  id="phone"
                  required 
                  placeholder="Your phone number" 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-slate-400 dark:placeholder-slate-600"
                />
              </div>

              <div>
                <label htmlFor="batch" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Preferred Batch</label>
                <div className="relative">
                  <select 
                    name="batch"
                    id="batch"
                    value={formData.batch}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none transition-all cursor-pointer"
                  >
                    <option value="Not Selected">Select a batch</option>
                    <option value="ALPHA Batch">ALPHA Batch</option>
                    <option value="BRAVO Batch">BRAVO Batch</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Message (Optional)</label>
                <textarea 
                  name="message"
                  id="message"
                  rows={3} 
                  placeholder="Any questions or special requirements?" 
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none placeholder-slate-400 dark:placeholder-slate-600"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Continue on WhatsApp
              </button>
            </form>
          </div>

          {/* Right Side Content */}
          <div className="flex flex-col gap-6">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 h-fit">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contact Information</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Reach out to us directly</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 transition-colors">
                    <Phone className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Phone</p>
                    <a href={`tel:${PHONE_NUMBER}`} className="text-blue-600 dark:text-blue-400 hover:underline decoration-blue-600/30">+91 9818429326</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded-lg group-hover:bg-green-100 dark:group-hover:bg-green-900/50 transition-colors">
                    <WhatsAppIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">WhatsApp</p>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline decoration-blue-600/30">Chat on WhatsApp</a>
                  </div>
                </div>

                {/* Email Contact removed */}
              </div>
            </div>

            <div className="bg-blue-600 dark:bg-blue-700 p-8 rounded-2xl shadow-xl text-white flex-grow flex flex-col justify-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10"></div>
               <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Limited Seats Available!</h3>
                <p className="text-blue-100 leading-relaxed">
                  Our batches fill up quickly due to the personalized attention each student receives. Enroll now to secure your spot and start your journey to English fluency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnrollmentForm;