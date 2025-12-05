import React from 'react';
import { PageRoute } from '../types';
import { MapPin, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Skavighna Limited</h3>
            <p className="text-slate-400 mb-4 max-w-xs">
              Providing top-tier IT consultancy and custom software solutions since 2021.
            </p>
            <div className="flex items-start text-slate-300 mb-2">
              <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-brand-400" />
              <span className="text-sm">
                Flat 111 Loughborough House,<br />
                2 Honour Gardens,<br />
                Dagenham, England, RM8 2GJ
              </span>
            </div>
            <div className="flex items-start text-slate-300">
              <Mail className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-brand-400" />
              <a href="mailto:skavighnalimited25@gmail.com" className="text-sm hover:text-white transition-colors">
                skavighnalimited25@gmail.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-brand-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate(PageRoute.HOME)} className="text-slate-300 hover:text-white transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => onNavigate(PageRoute.ABOUT)} className="text-slate-300 hover:text-white transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => onNavigate(PageRoute.CONTACT)} className="text-slate-300 hover:text-white transition-colors">Contact</button>
              </li>
            </ul>
          </div>

          {/* Legal / Status */}
          <div>
             <h3 className="text-lg font-semibold mb-4 text-brand-400">Company Details</h3>
             <ul className="space-y-2 text-sm text-slate-300">
               <li className="flex items-center">
                 <ShieldCheck className="h-4 w-4 mr-2 text-green-400" />
                 Status: Active
               </li>
               <li>Incorporated: Nov 2021</li>
               <li>SIC Code: 62020</li>
               <li>Registered in England & Wales</li>
             </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Skavighna Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};