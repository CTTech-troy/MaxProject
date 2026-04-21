import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../data/translations';
export function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const navLinks = [
  {
    path: '/',
    label: t.navHome
  },
  {
    path: '/screen',
    label: t.navScreening
  },
  {
    path: '/about',
    label: t.navAbout
  }];

  const languages: {
    code: Language;
    label: string;
  }[] = [
  {
    code: 'en',
    label: 'EN'
  },
  {
    code: 'yo',
    label: 'YO'
  },
  {
    code: 'ha',
    label: 'HA'
  },
  {
    code: 'ig',
    label: 'IG'
  }];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-teal-50 rounded-lg group-hover:bg-teal-100 transition-colors">
                <Activity className="w-6 h-6 text-teal-600" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-slate-900">
                {t.brandName}
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-4">
              {navLinks.map((link) =>
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.path ? 'bg-slate-100 text-teal-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                
                  {link.label}
                </Link>
              )}
            </div>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
              <Globe className="w-4 h-4 text-slate-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer">
                
                {languages.map((lang) =>
                <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                )}
              </select>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4 text-slate-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none">
                
                {languages.map((lang) =>
                <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                )}
              </select>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none">
              
              {isOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-b border-slate-200 overflow-hidden">
          
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${location.pathname === link.path ? 'bg-slate-100 text-teal-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
              
                  {link.label}
                </Link>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}