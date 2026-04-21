import { symptoms } from '../data/symptoms';
import type { Symptom } from '../data/symptoms';
import { diseases } from '../data/diseases';
import type { Disease } from '../data/diseases';

export interface DiseaseMatch {
  disease: Disease;
  score: number;
  confidence: 'Low' | 'Moderate' | 'High';
  matchedSymptoms: Symptom[];
  missingRequired: Symptom[];
}

export function calculateMatches(selectedSymptomIds: string[]): DiseaseMatch[] {
  if (selectedSymptomIds.length === 0) return [];

  const matches: DiseaseMatch[] = diseases.map((disease) => {
    let score = 0;
    const matched: Symptom[] = [];
    const missingReq: Symptom[] = [];

    // Check required symptoms
    disease.requiredSymptoms.forEach((reqId) => {
      const symp = symptoms.find((s) => s.id === reqId);
      if (!symp) return;

      if (selectedSymptomIds.includes(reqId)) {
        score += symp.weight * 2; // Heavy weight for required symptoms
        matched.push(symp);
      } else {
        score -= symp.weight; // Penalty for missing required
        missingReq.push(symp);
      }
    });

    // Check optional symptoms
    disease.optionalSymptoms.forEach((optId) => {
      const symp = symptoms.find((s) => s.id === optId);
      if (!symp) return;

      if (selectedSymptomIds.includes(optId)) {
        score += symp.weight; // Normal weight for optional
        matched.push(symp);
      }
    });

    // Boost for cluster matches (if they have most of the required symptoms)
    const requiredMatchRatio =
      disease.requiredSymptoms.filter((id) => selectedSymptomIds.includes(id))
        .length / disease.requiredSymptoms.length;
    if (requiredMatchRatio >= 0.5) {
      score *= 1.5;
    }

    // Determine confidence
    let confidence: 'Low' | 'Moderate' | 'High' = 'Low';
    if (requiredMatchRatio === 1 && matched.length >= 3) confidence = 'High';else
    if (requiredMatchRatio >= 0.5) confidence = 'Moderate';

    return {
      disease,
      score,
      confidence,
      matchedSymptoms: matched,
      missingRequired: missingReq
    };
  });

  // Filter out negative scores and sort by highest score
  return matches
    .filter((m) => m.score > 0 && m.matchedSymptoms.length > 0)
    .sort((a, b) => b.score - a.score);
}

export function hasRedFlagSymptoms(selectedSymptomIds: string[]): boolean {
  return selectedSymptomIds.some((id) => {
    const symp = symptoms.find((s) => s.id === id);
    return symp?.isRedFlag === true;
  });
}