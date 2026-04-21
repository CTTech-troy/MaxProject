import { useState } from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DiseaseMatch } from '../engine/scoringEngine';
import { UrgencyBadge } from './UrgencyBadge';
import { SymptomChip } from './SymptomChip';
import { useLanguage } from '../context/LanguageContext';
interface DiseaseCardProps {
  match: DiseaseMatch;
}
export function DiseaseCard({ match }: DiseaseCardProps) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const { disease, confidence, matchedSymptoms, missingRequired } = match;
  const confidenceColors = {
    High: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    Moderate: 'text-amber-600 bg-amber-50 border-amber-200',
    Low: 'text-slate-500 bg-slate-50 border-slate-200'
  };
  return (
    <motion.div
      layout
      className="glass-panel overflow-hidden transition-all duration-300 hover:border-slate-300">
      
      <div
        className="p-5 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
        onClick={() => setIsExpanded(!isExpanded)}>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-xl font-semibold text-slate-900">
              {disease.name}
            </h3>
            <UrgencyBadge level={disease.urgency} />
          </div>
          <p className="text-sm text-slate-500 line-clamp-1">
            {disease.description}
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6">
          <div className="text-right">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1 font-medium">
              {t.resultsMatchConfidence}
            </div>
            <div
              className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${confidenceColors[confidence]}`}>
              
              {confidence}
            </div>
          </div>
          <motion.button
            animate={{
              rotate: isExpanded ? 180 : 0
            }}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors">
            
            <ChevronDown className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded &&
        <motion.div
          initial={{
            height: 0,
            opacity: 0
          }}
          animate={{
            height: 'auto',
            opacity: 1
          }}
          exit={{
            height: 0,
            opacity: 0
          }}
          transition={{
            duration: 0.3,
            ease: 'easeInOut'
          }}
          className="overflow-hidden border-t border-slate-100 bg-slate-50/50">
          
            <div className="p-5 space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                  {t.resultsMatchedSymptoms}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {matchedSymptoms.map((s) =>
                <SymptomChip
                  key={s.id}
                  label={s.name}
                  selected={true}
                  isRedFlag={s.isRedFlag} />

                )}
                </div>
              </div>

              {missingRequired.length > 0 &&
            <div>
                  <h4 className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
                    {t.resultsMissingSymptoms}
                  </h4>
                  <div className="flex flex-wrap gap-2 opacity-70">
                    {missingRequired.map((s) =>
                <SymptomChip key={s.id} label={s.name} />
                )}
                  </div>
                </div>
            }

              <div className="bg-teal-50 border border-teal-100 rounded-xl p-4 shadow-sm">
                <h4 className="text-sm font-semibold text-teal-800 mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {t.resultsRecommendation}
                </h4>
                <p className="text-sm text-teal-900 leading-relaxed">
                  {disease.recommendation}
                </p>
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}