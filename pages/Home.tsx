import React from 'react';
import { PageRoute } from '../types';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { Smartphone, Globe, Code, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageRoute) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden pt-16">
        <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/seed/tech1/1920/1080')] bg-cover bg-center"></div>
        {/* Modern rich gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-brand-900/80"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <Reveal>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wider mb-6 leading-tight">
                Empowering Business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">Custom Technology</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 leading-9 tracking-wide max-w-2xl">
                Skavighna Limited delivers professional IT consultancy, web development, and mobile app solutions tailored to your unique business needs. Trusted in the UK since 2021.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => onNavigate(PageRoute.ABOUT)} 
                  className="text-lg px-8 py-4 rounded-full font-semibold shadow-lg shadow-brand-900/20 transition-all duration-300 ease-out hover:bg-brand-500 hover:scale-105 active:scale-95 hover:shadow-brand-500/40 border-0"
                >
                  Know About Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-50 via-white to-white opacity-50 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Our Services</h2>
              <p className="mt-2 text-3xl leading-8 font-extrabold tracking-wider text-slate-900 sm:text-4xl">
                Comprehensive IT Solutions
              </p>
              <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
                We translate complex requirements into robust, scalable software.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <Reveal delay={0.1}>
              <div className="group h-full p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-brand-100 transition-all duration-300 border border-slate-100 hover:-translate-y-2">
                <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors duration-300">
                  <Globe className="h-7 w-7 text-brand-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Web Development</h3>
                <p className="text-slate-600 mb-4 leading-loose tracking-wide">
                  Responsive, high-performance websites and web applications built with modern frameworks tailored to your preference.
                </p>
              </div>
            </Reveal>

            {/* Service 2 */}
            <Reveal delay={0.2}>
              <div className="group h-full p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-brand-100 transition-all duration-300 border border-slate-100 hover:-translate-y-2">
                <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors duration-300">
                  <Smartphone className="h-7 w-7 text-brand-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Mobile App Development</h3>
                <p className="text-slate-600 mb-4 leading-loose tracking-wide">
                  Native and cross-platform mobile solutions for iOS and Android that engage users and drive business growth.
                </p>
              </div>
            </Reveal>

            {/* Service 3 */}
            <Reveal delay={0.3}>
              <div className="group h-full p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl hover:shadow-brand-100 transition-all duration-300 border border-slate-100 hover:-translate-y-2">
                <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors duration-300">
                  <Code className="h-7 w-7 text-brand-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">IT Consultancy</h3>
                <p className="text-slate-600 mb-4 leading-loose tracking-wide">
                  Strategic advice to optimize your digital infrastructure, reduce costs, and implement the right technologies.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Centered, No Image */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6 tracking-wide">
              Why Choose Skavighna Limited?
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed tracking-wide">
              We combine technical expertise with deep industry knowledge to deliver results that matter.
            </p>
          </Reveal>
          
          <div className="space-y-4 max-w-xl mx-auto text-left">
            {[
              "UK Registered Company (Active since 2021)",
              "Custom Tech Stack Flexibility",
              "Transparent Communication",
              "Reliable Long-term Support",
              "Focus on ROI and Scalability"
            ].map((item, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <div className="flex items-center bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-brand-300 transition-colors duration-300">
                  <div className="flex-shrink-0 mr-4">
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                  </div>
                  <span className="text-slate-800 font-medium text-lg tracking-wide">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-700 py-24 relative overflow-hidden">
         {/* Decorative background elements */}
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-brand-400 blur-3xl"></div>
         </div>

        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to start your project?</h2>
            <p className="text-brand-100 mb-12 max-w-2xl mx-auto text-xl leading-9 tracking-wide">
              Let's discuss how Skavighna Limited can bring your vision to life with custom software solutions.
            </p>
            {/* Updated CTA Button: Compact Rectangle shape */}
            <button 
              onClick={() => onNavigate(PageRoute.CONTACT)} 
              className="px-4 py-2 text-sm font-bold text-slate-900 bg-white border border-slate-200 rounded-lg shadow-xl transition-all duration-300 ease-out hover:bg-slate-50 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              Contact Us Today
            </button>
          </div>
        </Reveal>
      </section>

    </div>
  );
};