import { motion, AnimatePresence } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../data/translations';
export function LanguageModal() {
  const {
    language,
    setLanguage,
    hasSelectedLanguage,
    setHasSelectedLanguage,
    t
  } = useLanguage();
  if (hasSelectedLanguage) return null;
  const languages: {
    code: Language;
    label: string;
    native: string;
  }[] = [
  {
    code: 'en',
    label: 'English',
    native: 'English'
  },
  {
    code: 'yo',
    label: 'Yoruba',
    native: 'Yorùbá'
  },
  {
    code: 'ha',
    label: 'Hausa',
    native: 'Hausa'
  },
  {
    code: 'ig',
    label: 'Igbo',
    native: 'Igbo'
  }];

  const handleContinue = () => {
    setHasSelectedLanguage(true);
  };
  return (
    <AnimatePresence>
      {!hasSelectedLanguage &&
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100">
          
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-teal-600">
                <Globe2 className="w-8 h-8" />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {t.langModalTitle}
              </h2>
              <p className="text-slate-500 mb-8">{t.langModalSubtitle}</p>

              <div className="space-y-3 mb-8">
                {languages.map((lang) =>
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${language === lang.code ? 'border-teal-600 bg-teal-50/50' : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}`}>
                
                    <span
                  className={`text-lg font-medium ${language === lang.code ? 'text-teal-900' : 'text-slate-700'}`}>
                  
                      {lang.native}
                    </span>
                    {language === lang.code &&
                <div className="w-5 h-5 rounded-full bg-teal-600 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                }
                  </button>
              )}
              </div>

              <button
              onClick={handleContinue}
              className="w-full primary-button py-4 text-lg">
              
                {t.continue}
              </button>
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}