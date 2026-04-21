import { motion } from 'framer-motion';
import { ShieldCheck, Users, Globe2, HeartPulse } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
export function AboutPage() {
  const { t } = useLanguage();
  const fadeIn = {
    initial: {
      opacity: 0,
      y: 20
    },
    whileInView: {
      opacity: 1,
      y: 0
    },
    viewport: {
      once: true
    },
    transition: {
      duration: 0.5
    }
  };
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          
          {t.aboutTitle}
        </motion.h1>
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="text-xl text-slate-600 max-w-2xl mx-auto">
          
          {t.aboutSubtitle}
        </motion.p>
      </div>

      <div className="space-y-16">
        <motion.section
          {...fadeIn}
          className="glass-panel p-8 md:p-10 bg-white">
          
          <div className="flex items-start gap-6">
            <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl shrink-0 hidden sm:block">
              <HeartPulse className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                {t.aboutWhatTitle}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t.aboutWhatDesc}
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          {...fadeIn}
          className="glass-panel p-8 md:p-10 bg-white">
          
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            {t.aboutWhyTitle}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.aboutWhyDesc}
          </p>
        </motion.section>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.section {...fadeIn} className="glass-panel p-8 bg-white">
            <Users className="w-8 h-8 text-teal-600 mb-4" />
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {t.aboutWhoTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed">{t.aboutWhoDesc}</p>
          </motion.section>

          <motion.section {...fadeIn} className="glass-panel p-8 bg-white">
            <ShieldCheck className="w-8 h-8 text-teal-600 mb-4" />
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {t.aboutHowTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed">{t.aboutHowDesc}</p>
          </motion.section>
        </div>

        <motion.section
          {...fadeIn}
          className="glass-panel p-8 md:p-10 bg-teal-900 text-white border-none">
          
          <div className="flex items-start gap-6">
            <div className="p-4 bg-teal-800 text-teal-300 rounded-2xl shrink-0 hidden sm:block">
              <Globe2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {t.aboutLangTitle}
              </h2>
              <p className="text-lg text-teal-100 leading-relaxed">
                {t.aboutLangDesc}
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          {...fadeIn}
          className="glass-panel p-8 md:p-10 bg-slate-50 border-slate-200">
          
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            {t.aboutSafetyTitle}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.aboutSafetyDesc}
          </p>
        </motion.section>
      </div>
    </div>);

}