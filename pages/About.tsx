import React from 'react';
import { PageRoute } from '../types';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { Shield, Target, Users, Award } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: PageRoute) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-slate-50 border-b border-slate-200 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <Reveal>
            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-6">About Skavighna Limited</h1>
            <p className="mt-4 text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner in digital transformation. We build software that builds businesses.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Company Background */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
          <Reveal width="100%">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Background</h2>
              <div className="prose prose-lg text-slate-600 space-y-4">
                <p>
                  Incorporated on <strong>10 November 2021</strong>, Skavighna Limited was founded with a clear mission: to provide high-quality, transparent, and reliable IT consultancy and development services to businesses across the United Kingdom.
                </p>
                <p>
                  Based in Dagenham, England, we specialize in understanding the unique challenges our clients face. Whether it is a startup looking for a Minimum Viable Product (MVP) or an established enterprise seeking to modernize legacy systems, we bring technical excellence to every project.
                </p>
                <p>
                  Our official SIC classification (62020) reflects our dedication to core Information Technology Consultancy activities, ensuring professional standards in every engagement.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal width="100%" delay={0.2}>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50">
               <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center">
                 <Award className="h-6 w-6 text-brand-600 mr-2" />
                 Company Facts
               </h3>
               <ul className="space-y-4">
                 <li className="flex justify-between border-b border-slate-100 pb-3">
                   <span className="text-slate-500">Incorporation Date</span>
                   <span className="font-medium text-slate-900">10 Nov 2021</span>
                 </li>
                 <li className="flex justify-between border-b border-slate-100 pb-3">
                   <span className="text-slate-500">Company Status</span>
                   <span className="font-medium text-green-600 flex items-center bg-green-50 px-2 py-1 rounded-full text-sm"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>Active</span>
                 </li>
                 <li className="flex justify-between border-b border-slate-100 pb-3">
                   <span className="text-slate-500">Location</span>
                   <span className="font-medium text-slate-900">Dagenham, UK</span>
                 </li>
                 <li className="flex justify-between border-b border-slate-100 pb-3">
                   <span className="text-slate-500">Last Accounts</span>
                   <span className="font-medium text-slate-900">30 Nov 2024</span>
                 </li>
               </ul>
            </div>
          </Reveal>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <Reveal width="100%" delay={0}>
            <div className="h-full text-center p-8 bg-slate-50 rounded-2xl hover:shadow-md transition-shadow duration-300">
              <div className="inline-flex items-center justify-center p-4 bg-white rounded-full mb-6 shadow-sm">
                <Target className="h-8 w-8 text-brand-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">To empower businesses by democratizing access to high-end custom software solutions.</p>
            </div>
          </Reveal>

          <Reveal width="100%" delay={0.1}>
            <div className="h-full text-center p-8 bg-slate-50 rounded-2xl hover:shadow-md transition-shadow duration-300">
              <div className="inline-flex items-center justify-center p-4 bg-white rounded-full mb-6 shadow-sm">
                <Shield className="h-8 w-8 text-brand-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Our Values</h3>
              <p className="text-slate-600 leading-relaxed">Integrity, Transparency, and a relentless commitment to technical quality.</p>
            </div>
          </Reveal>

          <Reveal width="100%" delay={0.2}>
            <div className="h-full text-center p-8 bg-slate-50 rounded-2xl hover:shadow-md transition-shadow duration-300">
              <div className="inline-flex items-center justify-center p-4 bg-white rounded-full mb-6 shadow-sm">
                <Users className="h-8 w-8 text-brand-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Our Focus</h3>
              <p className="text-slate-600 leading-relaxed">Building long-term partnerships with our clients, not just one-off projects.</p>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">Our Journey</h2>
          </Reveal>
          
          <div className="relative border-l-4 border-brand-100 ml-4 md:ml-0 space-y-16">
            
            <div className="relative pl-8 md:pl-12">
              {/* Dot outside Reveal to ensure correct alignment */}
              <div className="absolute -left-3.5 top-1 bg-white border-4 border-brand-500 w-7 h-7 rounded-full shadow-sm"></div>
              <Reveal delay={0.1}>
                <h3 className="text-2xl font-bold text-slate-900">November 2021</h3>
                <p className="text-brand-600 font-bold mb-3 uppercase tracking-wide text-sm">Inception</p>
                <p className="text-slate-600 text-lg">Skavighna Limited is incorporated in the UK, setting the foundation for a new standard in IT consultancy.</p>
              </Reveal>
            </div>

            <div className="relative pl-8 md:pl-12">
              {/* Dot outside Reveal to ensure correct alignment */}
              <div className="absolute -left-3.5 top-1 bg-white border-4 border-brand-500 w-7 h-7 rounded-full shadow-sm"></div>
              <Reveal delay={0.2}>
                <h3 className="text-2xl font-bold text-slate-900">2022 - 2023</h3>
                <p className="text-brand-600 font-bold mb-3 uppercase tracking-wide text-sm">Growth & Expansion</p>
                <p className="text-slate-600 text-lg">Expanded our portfolio of services to include bespoke mobile application development and complex web systems.</p>
              </Reveal>
            </div>

            <div className="relative pl-8 md:pl-12">
              {/* Dot outside Reveal to ensure correct alignment */}
              <div className="absolute -left-3.5 top-1 bg-white border-4 border-brand-500 w-7 h-7 rounded-full shadow-sm"></div>
              <Reveal delay={0.3}>
                <h3 className="text-2xl font-bold text-slate-900">2024 - Present</h3>
                <p className="text-brand-600 font-bold mb-3 uppercase tracking-wide text-sm">Scaling Excellence</p>
                <p className="text-slate-600 text-lg">Continuing to serve a growing client base with active accounts filed up to Nov 2024, ensuring financial stability and trustworthiness.</p>
              </Reveal>
            </div>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <Reveal>
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Ready to work with a reliable partner?</h2>
            <Button onClick={() => onNavigate(PageRoute.CONTACT)} size="lg" className="px-12 py-4 shadow-lg shadow-brand-500/20">
              Talk to Our Team
            </Button>
          </Reveal>
        </div>

      </div>
    </div>
  );
};