import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ShieldAlert, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  calculateMatches,
  hasRedFlagSymptoms } from
'../engine/scoringEngine';
import type { DiseaseMatch } from '../engine/scoringEngine';
import { DiseaseCard } from '../components/DiseaseCard';
import { useLanguage } from '../context/LanguageContext';
export function ResultsPage() {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [matches, setMatches] = useState<DiseaseMatch[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const selectedSymptoms = location.state?.symptoms as string[] || [];
  const hasRedFlags = hasRedFlagSymptoms(selectedSymptoms);
  useEffect(() => {
    if (selectedSymptoms.length === 0) {
      navigate('/screen');
      return;
    }
    const timer = setTimeout(() => {
      const results = calculateMatches(selectedSymptoms);
      setMatches(results);
      setIsAnalyzing(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [selectedSymptoms, navigate]);
  if (isAnalyzing) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center bg-white">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-teal-600 rounded-full border-t-transparent animate-spin"></div>
          <Activity className="absolute inset-0 m-auto w-8 h-8 text-teal-600 animate-pulse" />
        </div>
        <h2 className="text-2xl font-heading font-semibold text-slate-900 mb-2">
          {t.resultsAnalyzing}
        </h2>
        <p className="text-slate-500">{t.resultsAnalyzingDesc}</p>
      </div>);

  }
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate('/screen')}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-8 transition-colors font-medium">
        
        <ArrowLeft className="w-4 h-4" />
        {t.back}
      </button>

      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-3 text-slate-900">
          {t.resultsTitle}
        </h1>
        <p className="text-slate-600 text-lg">{t.resultsDesc}</p>
      </div>

      {hasRedFlags &&
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-10 shadow-sm">
        
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-100 rounded-xl shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">
                {t.resultsEmergencyTitle}
              </h3>
              <p className="text-red-700 leading-relaxed">
                {t.resultsEmergencyDesc}
              </p>
            </div>
          </div>
        </motion.div>
      }

      <div className="space-y-6">
        {matches.length > 0 ?
        matches.map((match, index) =>
        <motion.div
          key={match.disease.id}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1
          }}>
          
              <DiseaseCard match={match} />
            </motion.div>
        ) :

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="glass-panel p-12 text-center">
          
            <ShieldAlert className="w-16 h-16 text-slate-300 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-3 text-slate-800">
              {t.resultsNoMatchTitle}
            </h3>
            <p className="text-slate-500 max-w-md mx-auto text-lg leading-relaxed">
              {t.resultsNoMatchDesc}
            </p>
          </motion.div>
        }
      </div>
    </div>);

}