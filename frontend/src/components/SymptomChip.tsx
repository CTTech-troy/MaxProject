import { X } from 'lucide-react';
import { motion } from 'framer-motion';
interface SymptomChipProps {
  label: string;
  onRemove?: () => void;
  onClick?: () => void;
  selected?: boolean;
  isRedFlag?: boolean;
}
export function SymptomChip({
  label,
  onRemove,
  onClick,
  selected,
  isRedFlag
}: SymptomChipProps) {
  const baseClasses =
  'inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border';
  let stateClasses = '';
  if (selected) {
    stateClasses = isRedFlag ?
    'bg-red-50 border-red-200 text-red-700 shadow-sm' :
    'bg-teal-50 border-teal-200 text-teal-700 shadow-sm';
  } else {
    stateClasses =
    'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300';
  }
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        scale: 0.8
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      exit={{
        opacity: 0,
        scale: 0.8
      }}
      className={`${baseClasses} ${stateClasses} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}>
      
      {label}
      {onRemove &&
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className={`ml-2 -mr-1 p-0.5 rounded-full hover:bg-black/5 focus:outline-none`}>
        
          <X className="w-3 h-3" />
        </button>
      }
    </motion.div>);

}