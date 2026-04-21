import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Activity,
  Languages,
  HeartPulse,
  ArrowRight,
  Stethoscope,
  CheckCircle2 } from
'lucide-react';
import { useLanguage } from '../context/LanguageContext';
export function LandingPage() {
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
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100 text-teal-800 text-sm font-medium mb-8">
              
              <ShieldCheck className="w-4 h-4" /> Safe Symptom Pre-Screening
            </motion.div>
            <motion.h1
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              
              {t.heroTitle}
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
              className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
              
              {t.heroDesc}
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.2
              }}>
              
              <Link
                to="/screen"
                className="primary-button inline-flex items-center gap-2 px-8 py-4 text-lg">
                
                {t.heroCta} <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. How It Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              {t.howItWorksTitle}
            </h2>
            <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
            {
              icon: Activity,
              title: t.howItWorks1Title,
              desc: t.howItWorks1Desc
            },
            {
              icon: Stethoscope,
              title: t.howItWorks2Title,
              desc: t.howItWorks2Desc
            },
            {
              icon: HeartPulse,
              title: t.howItWorks3Title,
              desc: t.howItWorks3Desc
            }].
            map((step, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.2
              }}
              className="text-center">
              
                <div className="w-16 h-16 mx-auto bg-teal-50 rounded-2xl flex items-center justify-center mb-6 text-teal-600 shadow-sm border border-teal-100">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Why Use Before Hospital */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                {t.whyUseTitle}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                {t.whyUseDesc}
              </p>
              <ul className="space-y-4">
                {[
                'Organize your thoughts clearly',
                'Understand urgency levels',
                'Communicate better with doctors'].
                map((item, i) =>
                <li
                  key={i}
                  className="flex items-center gap-3 text-slate-700 font-medium">
                  
                    <CheckCircle2 className="w-5 h-5 text-teal-600" />
                    {item}
                  </li>
                )}
              </ul>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              className="glass-panel">
              
              <img src='/pind.png' alt='Description' className="w-full h-full object-cover rounded-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Common Symptoms */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              {t.commonSymptomsTitle}
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {t.commonSymptomsDesc}
            </p>
          </motion.div>
          <motion.div
            {...fadeIn}
            className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            
            {[
            'Fever',
            'Headache',
            'Stomach Pain',
            'Cough',
            'Fatigue',
            'Body Aches',
            'Nausea',
            'Sore Throat'].
            map((symp, i) =>
            <span
              key={i}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-slate-700 font-medium">
              
                {symp}
              </span>
            )}
          </motion.div>
        </div>
      </section>

      {/* 5. Language Accessibility */}
      <section className="py-24 bg-teal-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <Languages className="w-12 h-12 text-teal-400 mb-6" />
              <h2 className="text-3xl font-bold mb-6">{t.langAccessTitle}</h2>
              <p className="text-lg text-teal-100 leading-relaxed mb-8">
                {t.langAccessDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                {['English', 'Yorùbá', 'Hausa', 'Igbo'].map((lang, i) =>
                <span
                  key={i}
                  className="px-4 py-2 bg-teal-800 rounded-lg font-medium border border-teal-700">
                  
                    {lang}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Safety & Disclaimer */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            {...fadeIn}
            className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
            
            <ShieldCheck className="w-12 h-12 text-slate-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              {t.safetyTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed">{t.safetyDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              {t.ctaTitle}
            </h2>
            <p className="text-xl text-slate-600 mb-10">{t.ctaDesc}</p>
            <Link
              to="/screen"
              className="primary-button inline-flex items-center gap-2 px-10 py-5 text-lg">
              
              {t.ctaButton} <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>);

}