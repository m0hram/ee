export type Category = {
  id: string;
  title: string;
  defIds: string[];
  listIds: string[];
  mcqIds?: string[];
};

export type Definition = {
  id: string;
  english: string;
  arabic: string;
};

export type ListItem = {
  english: string;
  arabic: string;
};

export type List = {
  id: string;
  title: string;
  items: ListItem[];
};

export type MCQ = {
  id: number;
  question: string;
  options: { A: string; B: string; C: string; D: string; [key: string]: string };
  answer: 'A' | 'B' | 'C' | 'D';
};

export const categories: Category[] = [
  {
    id: 'past',
    title: 'أزمنة الماضي',
    defIds: ['ps_use', 'ps_form', 'ps_passive', 'ps_words', 'pp_idea', 'pp_form', 'pp_words', 'pp_nosooner', 'pc_usage', 'pc_while'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'present',
    title: 'أزمنة المضارع',
    defIds: ['prp_use', 'prp_form', 'prp_words', 'prs_use', 'prs_form', 'prc_use'],
    listIds: [],
    mcqIds: []
  },
  {
    id: 'future',
    title: 'المستقبل',
    defIds: ['fut_will', 'fut_goingto', 'fut_prc', 'fut_prs'],
    listIds: ['diff_will_going'],
    mcqIds: []
  },
  {
    id: 'direct',
    title: 'المباشر وغير المباشر',
    defIds: ['dir_intro', 'dir_tenses', 'dir_time', 'dir_words'],
    listIds: ['say_tell_list', 'time_words_list', 'tenses_shift_list'],
    mcqIds: []
  },
  {
    id: 'rules',
    title: 'قوانين وشجرة الحل',
    defIds: ['rule_1', 'rule_2', 'rule_3', 'rule_4', 'plan_tree'],
    listIds: ['quick_tree'],
    mcqIds: []
  }
];

export const definitions: Definition[] = [
  // Past Tenses
  { id: 'ps_use', english: 'Past Simple', arabic: 'حدث تم وانتهى في الماضي وليس له أثر.' },
  { id: 'ps_form', english: 'Form (Past Simple)', arabic: 'المثبت: V2 | النفي: didn\'t + V1 | السؤال: Did + فاعل + V1' },
  { id: 'ps_passive', english: 'Passive (Past Simple)', arabic: 'المجهول: was/were + P.P' },
  { id: 'ps_words', english: 'Keywords', arabic: 'yesterday, last, ago, once, in 1999' },
  
  { id: 'pp_idea', english: 'Past Perfect', arabic: 'الفكرة الذهبية: حدثين في الماضي، الحدث الأقدم يأخذ ماضي تام (had + PP).' },
  { id: 'pp_form', english: 'Form (Past Perfect)', arabic: 'فاعل + had + P.P' },
  { id: 'pp_words', english: 'Conjunctions', arabic: 'بعدهم (had+p.p) وقبلهم (V2): After, As soon as, When, Because' },
  { id: 'pp_nosooner', english: 'Special Links', arabic: 'No sooner ~ than, Hardly ~ when (عند البدء بها نقدم had على الفاعل)' },
  
  { id: 'pc_usage', english: 'Past Continuous', arabic: 'حدث كان مستمر في وقت محدد بالماضي: was/were + V-ing' },
  { id: 'pc_while', english: 'While / As', arabic: 'بعدها مباشرة (was/were + v-ing) والجملة الثانية (V2) إذا قطع الآخر.' },

  // Present Tenses
  { id: 'prp_use', english: 'Present Perfect', arabic: 'حدث اكتمل وله أثر حتى الآن، أو بدأ ومازال مستمراً.' },
  { id: 'prp_form', english: 'Form', arabic: 'فاعل + have/has + P.P' },
  { id: 'prp_words', english: 'Keywords', arabic: 'since, for, just, already, yet, recently, so far' },
  
  { id: 'prs_use', english: 'Present Simple', arabic: 'للتعبير عن حقائق، عادات، ومواعيد مجدولة وثابتة.' },
  { id: 'prs_form', english: 'Form', arabic: 'فاعل + V1 (مع s/es/ies للمفرد الغائب: he, she, it).' },
  { id: 'prc_use', english: 'Present Continuous', arabic: 'am/is/are + V-ing (أحداث تقع الآن، أو ترتيبات مستقبلية مؤكدة)' },

  // Future Forms
  { id: 'fut_will', english: 'Will', arabic: 'قرار سريع، وعد، تهديد، عرض مساعدة، تنبؤ بدون دليل.' },
  { id: 'fut_goingto', english: 'going to', arabic: 'خطة مدروسة، نية مسبقة، تنبؤ مبني على دليل واضح.' },
  { id: 'fut_prc', english: 'Present Continuous', arabic: 'ترتيبات وتجهيزات مستقبلية (تم الترتيب لها).' },
  { id: 'fut_prs', english: 'Present Simple', arabic: 'جداول المواعيد الثابتة (قطارات، طائرات، مباريات).' },

  // Direct & Indirect
  { id: 'dir_intro', english: 'Definition', arabic: 'نقل كلام من شخص لآخر. نربط بـ that ونتخلص من الأقواس.' },
  { id: 'dir_tenses', english: 'Tense Shifting', arabic: 'عندما يكون فعل القول في الماضي، نرفع الزمن درجة (مضارع ← ماضي).' },
  { id: 'dir_time', english: 'Exceptions to Shift', arabic: '1. فعل القول مضارع 2. قيل منذ لحظات 3. حقيقة علمية.' },
  { id: 'dir_words', english: 'Reporting Verbs', arabic: 'قال (said)، أخبر (told)، سأل (asked).' },

  // Rules
  { id: 'rule_1', english: 'No Subject Rule', arabic: 'أي رابط (After, Before, While) بدون فاعل يتبعه مباشرة V-ing.' },
  { id: 'rule_2', english: 'For vs Since', arabic: 'For + مدة محسوبة (3 years). Since + نقطة البداية (2010).' },
  { id: 'rule_3', english: 'Future Links', arabic: 'الروابط الزمنية (if, after) إذا قبلها مستقبل يأتي بعدها (مضارع) وليس مستقبل.' },
  { id: 'rule_4', english: 'Let vs Make', arabic: 'make في المجهول تصبح (be made to + مصدر).' },
  { id: 'plan_tree', english: 'Decision Tree Steps', arabic: '1. حدد الزمن 2. معلوم ولا مجهول؟ 3. ترتيب الحدثين لو وجدوا.' },
];

export const lists: List[] = [
  {
    id: 'diff_will_going',
    title: 'مقارنة سريعة: will vs going to',
    items: [
      { english: 'will', arabic: 'بدون دليل / قرار سريع' },
      { english: 'going to', arabic: 'يوجد دليل / نية وخطة' },
    ]
  },
  {
    id: 'say_tell_list',
    title: 'تحويل أفعال القول',
    items: [
      { english: 'say', arabic: 'say' },
      { english: 'say to', arabic: 'tell' },
      { english: 'said', arabic: 'said' },
      { english: 'said to', arabic: 'told' },
    ]
  },
  {
    id: 'tenses_shift_list',
    title: 'تحويلات الأزمنة',
    items: [
      { english: 'am / is / are', arabic: 'was / were' },
      { english: 'will / can / may', arabic: 'would / could / might' },
      { english: 'Present Simple', arabic: 'Past Simple' },
      { english: 'Past Simple', arabic: 'Past Perfect (had + P.P)' },
    ]
  },
  {
    id: 'time_words_list',
    title: 'تحويلات الظروف',
    items: [
      { english: 'now', arabic: 'then' },
      { english: 'today', arabic: 'that day' },
      { english: 'tomorrow', arabic: 'the next day' },
      { english: 'yesterday', arabic: 'the previous day' },
      { english: 'here', arabic: 'there' },
    ]
  },
  {
    id: 'quick_tree',
    title: 'شجرة الحل السريع',
    items: [
      { english: 'يوجد حدث واحد فقط', arabic: 'غالبا ماضي بسيط' },
      { english: 'يوجد حدثين', arabic: 'الأقدم (الأول) ماضي تام' },
      { english: 'مدة ولسه مستمر', arabic: 'مضارع تام' },
      { english: 'دليل في المستقبل', arabic: 'going to' },
    ]
  }
];

export const mcqs: MCQ[] = [];
