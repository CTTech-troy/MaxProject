export interface Symptom {
  id: string;
  name: string;
  aliases: string[];
  regionId: string;
  weight: number; // 1-10 scale of medical importance
  isRedFlag?: boolean;
}

export const symptoms: Symptom[] = [
// Head
{
  id: 's_headache',
  name: 'Headache',
  aliases: ['head pain', 'migraine', 'head hurts'],
  regionId: 'head',
  weight: 4
},
{
  id: 's_dizziness',
  name: 'Dizziness',
  aliases: ['lightheaded', 'vertigo', 'spinning'],
  regionId: 'head',
  weight: 5
},
{
  id: 's_blurred_vision',
  name: 'Blurred Vision',
  aliases: ['trouble seeing', 'vision loss', 'blurry eyes'],
  regionId: 'head',
  weight: 8,
  isRedFlag: true
},
{
  id: 's_ear_pain',
  name: 'Ear Pain',
  aliases: ['earache', 'ear hurts'],
  regionId: 'head',
  weight: 3
},
{
  id: 's_runny_nose',
  name: 'Runny Nose',
  aliases: ['sniffles', 'nasal congestion'],
  regionId: 'head',
  weight: 2
},
{
  id: 's_sneezing',
  name: 'Sneezing',
  aliases: ['achoo'],
  regionId: 'head',
  weight: 2
},

// Neck
{
  id: 's_sore_throat',
  name: 'Sore Throat',
  aliases: ['throat pain', 'scratchy throat', 'hurts to swallow'],
  regionId: 'neck',
  weight: 3
},
{
  id: 's_neck_stiffness',
  name: 'Neck Stiffness',
  aliases: ['stiff neck', 'cant move neck'],
  regionId: 'neck',
  weight: 7,
  isRedFlag: true
},
{
  id: 's_neck_pain',
  name: 'Neck Pain',
  aliases: ['neck hurts'],
  regionId: 'neck',
  weight: 4
},
{
  id: 's_difficulty_swallowing',
  name: 'Difficulty Swallowing',
  aliases: ['dysphagia', 'hard to swallow'],
  regionId: 'neck',
  weight: 6
},

// Chest
{
  id: 's_chest_pain',
  name: 'Chest Pain',
  aliases: ['heart pain', 'chest tightness', 'chest hurts'],
  regionId: 'chest',
  weight: 10,
  isRedFlag: true
},
{
  id: 's_cough',
  name: 'Cough',
  aliases: ['hacking', 'coughing'],
  regionId: 'chest',
  weight: 4
},
{
  id: 's_shortness_breath',
  name: 'Shortness of Breath',
  aliases: ['trouble breathing', 'gasping', 'cant breathe'],
  regionId: 'chest',
  weight: 9,
  isRedFlag: true
},
{
  id: 's_wheezing',
  name: 'Wheezing',
  aliases: ['whistling breath'],
  regionId: 'chest',
  weight: 6
},
{
  id: 's_palpitations',
  name: 'Palpitations',
  aliases: ['heart racing', 'fast heartbeat'],
  regionId: 'chest',
  weight: 7
},

// Abdomen
{
  id: 's_nausea',
  name: 'Nausea',
  aliases: ['feeling sick', 'queasy', 'want to throw up'],
  regionId: 'abdomen',
  weight: 4
},
{
  id: 's_vomiting',
  name: 'Vomiting',
  aliases: ['throwing up', 'puking', 'barfing'],
  regionId: 'abdomen',
  weight: 6
},
{
  id: 's_diarrhea',
  name: 'Diarrhea',
  aliases: ['loose stools', 'runs', 'watery poop'],
  regionId: 'abdomen',
  weight: 5
},
{
  id: 's_stomach_pain',
  name: 'Stomach Pain',
  aliases: ['belly ache', 'abdominal pain', 'stomach hurts', 'tummy ache'],
  regionId: 'abdomen',
  weight: 6
},
{
  id: 's_loss_appetite',
  name: 'Loss of Appetite',
  aliases: ['not hungry', 'cant eat'],
  regionId: 'abdomen',
  weight: 3
},
{
  id: 's_bloating',
  name: 'Bloating',
  aliases: ['swollen belly', 'gas'],
  regionId: 'abdomen',
  weight: 3
},

// Back
{
  id: 's_lower_back_pain',
  name: 'Lower Back Pain',
  aliases: ['backache', 'lumbar pain'],
  regionId: 'back',
  weight: 4
},
{
  id: 's_upper_back_pain',
  name: 'Upper Back Pain',
  aliases: ['shoulder blade pain'],
  regionId: 'back',
  weight: 4
},

// Pelvis
{
  id: 's_frequent_urination',
  name: 'Frequent Urination',
  aliases: ['peeing a lot', 'always have to pee'],
  regionId: 'pelvis',
  weight: 4
},
{
  id: 's_painful_urination',
  name: 'Painful Urination',
  aliases: ['burning pee', 'hurts to pee'],
  regionId: 'pelvis',
  weight: 6
},

// Arms & Legs & Joints
{
  id: 's_joint_pain',
  name: 'Joint Pain',
  aliases: ['aching joints', 'stiff joints', 'joint ache'],
  regionId: 'joints',
  weight: 4
},
{
  id: 's_numbness',
  name: 'Numbness',
  aliases: ['tingling', 'loss of feeling', 'pins and needles'],
  regionId: 'arms',
  weight: 7,
  isRedFlag: true
},
{
  id: 's_arm_weakness',
  name: 'Arm Weakness',
  aliases: ['weak arm', 'cant lift arm'],
  regionId: 'arms',
  weight: 8,
  isRedFlag: true
},
{
  id: 's_wrist_pain',
  name: 'Wrist Pain',
  aliases: ['wrist hurts'],
  regionId: 'arms',
  weight: 3
},
{
  id: 's_leg_swelling',
  name: 'Leg Swelling',
  aliases: ['swollen legs', 'edema', 'puffy ankles'],
  regionId: 'legs',
  weight: 5
},
{
  id: 's_leg_pain',
  name: 'Leg Pain',
  aliases: ['legs hurt', 'calf pain'],
  regionId: 'legs',
  weight: 4
},
{
  id: 's_knee_pain',
  name: 'Knee Pain',
  aliases: ['knees hurt'],
  regionId: 'joints',
  weight: 4
},

// General
{
  id: 's_fever',
  name: 'Fever',
  aliases: ['high temperature', 'hot', 'feverish'],
  regionId: 'general',
  weight: 6
},
{
  id: 's_fatigue',
  name: 'Fatigue',
  aliases: ['tiredness', 'exhaustion', 'sleepy', 'weak'],
  regionId: 'general',
  weight: 3
},
{
  id: 's_body_aches',
  name: 'Body Aches',
  aliases: ['muscle pain', 'soreness', 'everything hurts'],
  regionId: 'general',
  weight: 4
},
{
  id: 's_chills',
  name: 'Chills',
  aliases: ['shivering', 'cold sweats'],
  regionId: 'general',
  weight: 5
},
{
  id: 's_weight_loss',
  name: 'Unexplained Weight Loss',
  aliases: ['losing weight'],
  regionId: 'general',
  weight: 6
},
{
  id: 's_night_sweats',
  name: 'Night Sweats',
  aliases: ['sweating at night'],
  regionId: 'general',
  weight: 5
},
{
  id: 's_skin_rash',
  name: 'Skin Rash',
  aliases: ['hives', 'red skin', 'itchy spots'],
  regionId: 'general',
  weight: 4
}];