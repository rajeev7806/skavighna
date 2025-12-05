import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { MapPin, Mail, Phone, Send } from 'lucide-react';

interface ContactProps {
  onNavigate: (page: PageRoute) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'Web Development',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Construct the email content
    const subject = `New Inquiry from ${formData.firstName} ${formData.lastName} - ${formData.service}`;
    const body = `Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Service Interest: ${formData.service}

Message:
${formData.message}`;

    // Create the mailto link
    const mailtoLink = `mailto:skavighnalimited25@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open user's email client
    window.location.href = mailtoLink;

    // Show success state
    setTimeout(() => {
      setFormStatus('success');
      // Reset form after a delay or keep success message
    }, 1000);
  };

  const handleReset = () => {
    setFormStatus('idle');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      service: 'Web Development',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-brand-700 py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl mb-6 tracking-wide">Get in Touch</h1>
            <p className="text-xl text-brand-100 max-w-2xl mx-auto leading-relaxed tracking-wide">
              Have a project in mind? Let's discuss how we can help your business grow.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Contact Information Card */}
          <Reveal delay={0.2} width="100%">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden h-full">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-8 tracking-wide">Contact Information</h2>
                <div className="space-y-8">
                  
                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                        <MapPin className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-5">
                      <h3 className="text-lg font-medium text-slate-900 mb-2 tracking-wide">Registered Office</h3>
                      <p className="text-slate-600 leading-loose tracking-wide">
                        Flat 111 Loughborough House<br />
                        2 Honour Gardens<br />
                        Dagenham, England<br />
                        RM8 2GJ
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                        <Mail className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-5">
                      <h3 className="text-lg font-medium text-slate-900 mb-2 tracking-wide">Email Us</h3>
                      <p className="text-slate-600 leading-relaxed tracking-wide">
                        <a href="mailto:info@skavighna.com" className="hover:text-brand-600 transition-colors font-medium">info@skavighna.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                        <Phone className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-5">
                      <h3 className="text-lg font-medium text-slate-900 mb-2 tracking-wide">Call Us</h3>
                      <p className="text-slate-600 font-medium leading-relaxed tracking-wide">
                        +44 (0) 20 1234 5678
                      </p>
                      <p className="text-sm text-slate-400 mt-2 tracking-wide">(Mon-Fri, 9am - 5pm GMT)</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.4} width="100%">
            <div className="bg-white rounded-xl shadow-xl p-8 h-full">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-wide">Send us a Message</h2>
              
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fade-in">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Send className="h-10 w-10 ml-1" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 tracking-wide">Message Prepared!</h3>
                  <p className="text-slate-600 mb-8 max-w-xs mx-auto leading-relaxed tracking-wide">We've opened your email client with the message details. Please click send to complete the process.</p>
                  <Button onClick={handleReset} variant="secondary">Send Another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2 tracking-wide">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        required 
                        value={formData.firstName}
                        onChange={handleChange}
                        className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:border-brand-500 focus:ring-brand-500 transition-all sm:text-sm tracking-wide" 
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2 tracking-wide">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        required 
                        value={formData.lastName}
                        onChange={handleChange}
                        className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:border-brand-500 focus:ring-brand-500 transition-all sm:text-sm tracking-wide" 
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2 tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:border-brand-500 focus:ring-brand-500 transition-all sm:text-sm tracking-wide" 
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2 tracking-wide">Service Interested In</label>
                    <div className="relative">
                      <select 
                        id="service" 
                        value={formData.service}
                        onChange={handleChange}
                        className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:border-brand-500 focus:ring-brand-500 transition-all sm:text-sm appearance-none tracking-wide"
                      >
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>IT Consultancy</option>
                        <option>Other</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                        <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2 tracking-wide">Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      required 
                      value={formData.message}
                      onChange={handleChange}
                      className="block w-full rounded-lg border-slate-300 bg-slate-50 border p-3 focus:border-brand-500 focus:ring-brand-500 transition-all sm:text-sm tracking-wide"
                    ></textarea>
                  </div>

                  <Button type="submit" fullWidth disabled={formStatus === 'submitting'} className="py-4 text-lg tracking-wide">
                    {formStatus === 'submitting' ? 'Preparing Email...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </Reveal>

        </div>
      </div>
    </div>
  );
};