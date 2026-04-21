import { AlertTriangle, Activity, HeartPulse, ShieldCheck } from 'lucide-react';
import type { UrgencyLevel } from '../data/diseases';
interface UrgencyBadgeProps {
  level: UrgencyLevel;
}
export function UrgencyBadge({ level }: UrgencyBadgeProps) {
  const config = {
    'self-care': {
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      icon: ShieldCheck,
      label: 'Self Care'
    },
    clinic: {
      color: 'text-teal-700',
      bg: 'bg-teal-50',
      border: 'border-teal-200',
      icon: Activity,
      label: 'Clinic Visit'
    },
    urgent: {
      color: 'text-amber-700',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      icon: HeartPulse,
      label: 'Urgent Care'
    },
    emergency: {
      color: 'text-red-700',
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: AlertTriangle,
      label: 'Emergency'
    }
  };
  const { color, bg, border, icon: Icon, label } = config[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${bg} ${border} ${color}`}>
      
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>);

}