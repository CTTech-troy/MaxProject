export type UrgencyLevel = 'self-care' | 'clinic' | 'urgent' | 'emergency';

export interface Disease {
  id: string;
  name: string;
  description: string;
  requiredSymptoms: string[]; // Symptom IDs
  optionalSymptoms: string[]; // Symptom IDs
  urgency: UrgencyLevel;
  recommendation: string;
}

export const diseases: Disease[] = [
{
  id: 'd_common_cold',
  name: 'Common Cold',
  description:
  'A viral infection of your nose and throat (upper respiratory tract).',
  requiredSymptoms: ['s_cough', 's_sore_throat', 's_runny_nose'],
  optionalSymptoms: ['s_headache', 's_fatigue', 's_fever', 's_sneezing'],
  urgency: 'self-care',
  recommendation:
  'Rest, stay hydrated, and use over-the-counter cold medications. Seek medical attention if symptoms worsen or last more than 10 days.'
},
{
  id: 'd_influenza',
  name: 'Influenza (Flu)',
  description: 'A viral infection that attacks your respiratory system.',
  requiredSymptoms: ['s_fever', 's_body_aches', 's_fatigue', 's_chills'],
  optionalSymptoms: ['s_cough', 's_headache', 's_sore_throat'],
  urgency: 'clinic',
  recommendation:
  'Rest and hydration are key. Antiviral drugs may be prescribed if caught early. Visit a clinic if you are at high risk for complications.'
},
{
  id: 'd_pneumonia',
  name: 'Pneumonia',
  description:
  'An infection that inflames the air sacs in one or both lungs.',
  requiredSymptoms: ['s_cough', 's_fever', 's_shortness_breath'],
  optionalSymptoms: ['s_chest_pain', 's_fatigue', 's_chills'],
  urgency: 'urgent',
  recommendation:
  'Requires medical evaluation. Bacterial pneumonia needs antibiotics. Seek urgent care, especially if breathing is difficult.'
},
{
  id: 'd_gastroenteritis',
  name: 'Gastroenteritis (Stomach Flu)',
  description:
  'An intestinal infection marked by diarrhea, cramps, nausea, vomiting, and fever.',
  requiredSymptoms: ['s_diarrhea', 's_vomiting', 's_nausea'],
  optionalSymptoms: [
  's_stomach_pain',
  's_fever',
  's_fatigue',
  's_loss_appetite'],

  urgency: 'self-care',
  recommendation:
  'Focus on hydration with water and electrolytes. Eat bland foods. Seek care if you cannot keep liquids down for 24 hours or show signs of dehydration.'
},
{
  id: 'd_heart_attack',
  name: 'Possible Heart Attack',
  description:
  'A medical emergency where blood flow to the heart is blocked.',
  requiredSymptoms: ['s_chest_pain'],
  optionalSymptoms: [
  's_shortness_breath',
  's_nausea',
  's_dizziness',
  's_fatigue',
  's_arm_weakness'],

  urgency: 'emergency',
  recommendation:
  'CALL EMERGENCY SERVICES IMMEDIATELY. Do not drive yourself to the hospital. Chew aspirin if available and not allergic.'
},
{
  id: 'd_migraine',
  name: 'Migraine',
  description:
  'A headache of varying intensity, often accompanied by nausea and sensitivity to light and sound.',
  requiredSymptoms: ['s_headache'],
  optionalSymptoms: ['s_nausea', 's_blurred_vision', 's_dizziness'],
  urgency: 'clinic',
  recommendation:
  'Rest in a dark, quiet room. Use prescribed or over-the-counter pain relievers. See a doctor if headaches are new, severe, or frequent.'
},
{
  id: 'd_malaria',
  name: 'Malaria',
  description:
  'A disease caused by a plasmodium parasite, transmitted by the bite of infected mosquitoes.',
  requiredSymptoms: ['s_fever', 's_chills', 's_fatigue'],
  optionalSymptoms: [
  's_headache',
  's_nausea',
  's_body_aches',
  's_night_sweats'],

  urgency: 'urgent',
  recommendation:
  'Requires immediate medical testing and prescription antimalarial drugs. Do not delay treatment.'
},
{
  id: 'd_typhoid',
  name: 'Typhoid Fever',
  description:
  'A bacterial disease spread through contaminated food and water or close contact.',
  requiredSymptoms: ['s_fever', 's_stomach_pain', 's_fatigue'],
  optionalSymptoms: [
  's_headache',
  's_diarrhea',
  's_loss_appetite',
  's_skin_rash'],

  urgency: 'urgent',
  recommendation:
  'Requires antibiotics. Seek medical care promptly for testing and treatment.'
},
{
  id: 'd_asthma',
  name: 'Asthma Flare-up',
  description:
  'A condition in which your airways narrow and swell and may produce extra mucus.',
  requiredSymptoms: ['s_shortness_breath', 's_wheezing'],
  optionalSymptoms: ['s_cough', 's_chest_pain'],
  urgency: 'urgent',
  recommendation:
  'Use your rescue inhaler. If symptoms do not improve or worsen, seek emergency medical care immediately.'
},
{
  id: 'd_tuberculosis',
  name: 'Tuberculosis (TB)',
  description:
  'A potentially serious infectious bacterial disease that mainly affects the lungs.',
  requiredSymptoms: ['s_cough', 's_weight_loss', 's_night_sweats'],
  optionalSymptoms: ['s_fever', 's_fatigue', 's_chest_pain'],
  urgency: 'clinic',
  recommendation:
  'Requires specific long-term antibiotics. See a doctor for a TB test and chest X-ray.'
},
{
  id: 'd_bronchitis',
  name: 'Bronchitis',
  description:
  'Inflammation of the lining of bronchial tubes, which carry air to and from the lungs.',
  requiredSymptoms: ['s_cough', 's_fatigue'],
  optionalSymptoms: ['s_shortness_breath', 's_chest_pain', 's_fever'],
  urgency: 'clinic',
  recommendation:
  'Rest and hydration. See a doctor if cough lasts more than 3 weeks, produces discolored mucus, or is accompanied by a fever.'
},
{
  id: 'd_peptic_ulcer',
  name: 'Peptic Ulcer Disease',
  description:
  'A sore that develops on the lining of the esophagus, stomach, or small intestine.',
  requiredSymptoms: ['s_stomach_pain', 's_nausea'],
  optionalSymptoms: ['s_vomiting', 's_bloating', 's_loss_appetite'],
  urgency: 'clinic',
  recommendation:
  'Avoid spicy foods and NSAIDs. See a doctor for diagnosis and acid-reducing medication.'
},
{
  id: 'd_uti',
  name: 'Urinary Tract Infection (UTI)',
  description:
  'An infection in any part of the urinary system, the kidneys, bladder, or urethra.',
  requiredSymptoms: ['s_frequent_urination', 's_painful_urination'],
  optionalSymptoms: ['s_stomach_pain', 's_fever', 's_lower_back_pain'],
  urgency: 'clinic',
  recommendation:
  'Drink plenty of water. Requires a doctor visit for a urine test and antibiotics.'
},
{
  id: 'd_meningitis',
  name: 'Meningitis',
  description:
  'Inflammation of brain and spinal cord membranes, typically caused by an infection.',
  requiredSymptoms: ['s_fever', 's_headache', 's_neck_stiffness'],
  optionalSymptoms: ['s_nausea', 's_vomiting', 's_blurred_vision'],
  urgency: 'emergency',
  recommendation:
  'MEDICAL EMERGENCY. Seek immediate emergency care. Bacterial meningitis can be life-threatening within hours.'
},
{
  id: 'd_sinusitis',
  name: 'Sinusitis',
  description:
  'A condition in which the cavities around the nasal passages become inflamed.',
  requiredSymptoms: ['s_headache', 's_runny_nose'],
  optionalSymptoms: ['s_sore_throat', 's_cough', 's_fever', 's_fatigue'],
  urgency: 'self-care',
  recommendation:
  'Use saline nasal spray and decongestants. See a doctor if symptoms last more than 10 days or worsen.'
}];