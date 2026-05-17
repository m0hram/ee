export type QuestionType = 'mcq' | 'text';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  question: string;
  answer: string;
  explanation: string;
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  prompt?: string; // Keyword in brackets
}

export interface ExamSection {
  id: string;
  title: string;
  passage?: string;
  questions: (MCQQuestion | TextQuestion)[];
}

export const examSections: ExamSection[] = [
  {
    id: 'q1',
    title: 'السؤال الأول: اختر الإجابة الصحيحة',
    questions: [
      {
        id: 'q1-1',
        type: 'mcq',
        question: 'Yesterday, Ali .......... football with his friends.',
        options: ['play', 'played', 'plays', 'playing'],
        answer: 'played',
        explanation: 'عشان فيه كلمة Yesterday بتدل على الماضي البسيط (حدث انتهى)، فبنختار التصريف التاني للفعل played.'
      },
      {
        id: 'q1-2',
        type: 'mcq',
        question: 'After Mona .......... her homework, she went out.',
        options: ['finished', 'had finished', 'has finished', 'finishing'],
        answer: 'had finished',
        explanation: 'قاعدة After بييجي بعدها (ماضي تام) اللي هو الحدث الأول had + PP، والناحية التانية ماضي بسيط went.'
      },
      {
        id: 'q1-3',
        type: 'mcq',
        question: 'I .......... my uncle since 2020.',
        options: ['visited', 'have visited', 'had visited', 'visit'],
        answer: 'have visited',
        explanation: 'كلمة since بتدل على المضارع التام، وبتاخد نقطة بداية الحدث، فبنختار have + PP عشان I بتاخد have.'
      },
      {
        id: 'q1-4',
        type: 'mcq',
        question: 'Look! The baby is crying. He .......... fall.',
        options: ['will', 'is going to', 'has', 'had'],
        answer: 'is going to',
        explanation: 'الفعل بيبكي دلوقتي قدامي، ده "دليل مرئي" على إن فيه حاجة هتحصل، فبنستخدم is going to بدل will.'
      },
      {
        id: 'q1-5',
        type: 'mcq',
        question: 'By the time we arrived, the film ..........',
        options: ['started', 'had started', 'starts', 'has started'],
        answer: 'had started',
        explanation: 'قاعدة By the time بتعامل زي Before، بييجي وراها ماضي بسيط، والناحية التانية ماضي تام had + PP (الفيلم بدأ الأول).'
      },
      {
        id: 'q1-6',
        type: 'mcq',
        question: 'My father .......... to Cairo tomorrow.',
        options: ['travelled', 'travels', 'is travelling', 'travel'],
        answer: 'is travelling',
        explanation: 'السفر محتاج ترتيبات (تذاكر وشنط)، ولما يكون فيه ترتيبات مؤكدة للمستقبل بنستخدم المضارع المستمر am/is/are + v-ing.'
      },
      {
        id: 'q1-7',
        type: 'mcq',
        question: 'I think Egypt .......... the match.',
        options: ['wins', 'won', 'will win', 'is winning'],
        answer: 'will win',
        explanation: 'كلمة think (أعتقد) بتدل على التنبؤ بدون دليل مؤكد، فبنستخدم will + المصدر.'
      },
      {
        id: 'q1-8',
        type: 'mcq',
        question: 'No sooner had she eaten .......... she slept.',
        options: ['when', 'than', 'while', 'after'],
        answer: 'than',
        explanation: 'من الثوابت: No sooner بتاخد معاها كلمة than عشان تربط الجملتين، أما Hardly و Scarcely بياخدوا when.'
      },
      {
        id: 'q1-9',
        type: 'mcq',
        question: 'We .......... in this house for ten years.',
        options: ['lived', 'have lived', 'had lived', 'living'],
        answer: 'have lived',
        explanation: 'كلمة for وراها مدة زمنية بتدل على المضارع التام، فبنختار have lived (حدث بدأ ومستمر أو له أثر).'
      },
      {
        id: 'q1-10',
        type: 'mcq',
        question: 'The train .......... at 6 tomorrow morning.',
        options: ['leave', 'leaves', 'left', 'leaving'],
        answer: 'leaves',
        explanation: 'مواعيد المواصلات (قطارات، طيارات) دي "جداول زمنية ثابتة"، فبنستخدم معاها مضارع بسيط (الفعل آخره s مع المفرد) حتى لو فيه tomorrow.'
      },
      {
        id: 'q1-11',
        type: 'mcq',
        question: 'He said that he .......... tired then.',
        options: ['is', 'was', 'were', 'has'],
        answer: 'was',
        explanation: 'الجملة غير مباشر، وفعل القول said (ماضي)، وكلمة then كان أصلها now، فبنرفع الزمن درجة للماضي ونختار was للمفرد.'
      },
      {
        id: 'q1-12',
        type: 'mcq',
        question: 'While I .......... TV, my friend called me.',
        options: ['watched', 'was watching', 'watch', 'watches'],
        answer: 'was watching',
        explanation: 'قاعدة While (بينما) بييجي وراها ماضي مستمر (كان شغال)، والحدث اللي قطعه (رن التليفون) بيبقى ماضي بسيط.'
      },
      {
        id: 'q1-13',
        type: 'mcq',
        question: 'Hardly had the teacher entered the class .......... the students became quiet.',
        options: ['than', 'after', 'when', 'before'],
        answer: 'when',
        explanation: 'زي ما قولنا فوق، Hardly و Scarcely بياخدوا الكلمة when بين الجملتين.'
      },
      {
        id: 'q1-14',
        type: 'mcq',
        question: 'Last year, we .......... to Luxor.',
        options: ['travel', 'travels', 'travelled', 'travelling'],
        answer: 'travelled',
        explanation: 'Last year من علامات الماضي البسيط (الحدث خلص السنة اللي فاتت)، فبنختار travelled.'
      },
      {
        id: 'q1-15',
        type: 'mcq',
        question: 'They .......... dinner before their father arrived.',
        options: ['had had', 'have', 'has', 'having'],
        answer: 'had had',
        explanation: 'قاعدة before وراها ماضي بسيط (arrived)، وقبلها ماضي تام. الماضي التام بيتكون من had + التصريف التالت من (have) اللي هو (had)، فالتكوين بيبقى had had.'
      },
      {
        id: 'q1-16',
        type: 'mcq',
        question: 'I .......... just finished my work.',
        options: ['have', 'has', 'had', 'having'],
        answer: 'have',
        explanation: 'كلمة just بتيجي في وسط المضارع التام بين have/has والتصريف التالت. الفاعل I بياخد have.'
      },
      {
        id: 'q1-17',
        type: 'mcq',
        question: 'We have decided that we .......... abroad next year.',
        options: ['travelled', 'are going to travel', 'will travelled', 'had travelled'],
        answer: 'are going to travel',
        explanation: 'كلمة decided (قررنا) بتدل على النية أو القرار المسبق، ودي من استخدامات am/is/are + going to + المصدر.'
      },
      {
        id: 'q1-18',
        type: 'mcq',
        question: 'The room .......... yesterday.',
        options: ['cleaned', 'was cleaned', 'is cleaning', 'clean'],
        answer: 'was cleaned',
        explanation: 'الأوضة مش هتنضف نفسها، دي مبني للمجهول في الماضي (عشان yesterday)، المجهول في الماضي: was/were + التصريف التالت.'
      },
      {
        id: 'q1-19',
        type: 'mcq',
        question: 'Since Ahmed was young, he .......... swimming.',
        options: ['loved', 'has loved', 'love', 'loving'],
        answer: 'has loved',
        explanation: 'قاعدة Since المشهورة: بييجي وراها ماضي بسيط (was)، والجملة التانية بتكون مضارع تام (has loved).'
      },
      {
        id: 'q1-20',
        type: 'mcq',
        question: 'She promised that she .......... help me.',
        options: ['will', 'would', 'can', 'may'],
        answer: 'would',
        explanation: 'كلمة promised (وعدت) في الماضي، فبنحول will بتاعة المستقبل إلى would عشان الجملة كلها في السكة الماضي المباشر وغير المباشر.'
      }
    ]
  },
  {
    id: 'q2',
    title: 'السؤال الثاني: صحح الخطأ الكلمات',
    questions: [
      {
        id: 'q2-1',
        type: 'text',
        question: 'I (have seen) him yesterday.',
        answer: 'saw',
        explanation: 'yesterday بتدل على ماضي بسيط، فالتصريف التاني من see هو saw بدل (have seen).'
      },
      {
        id: 'q2-2',
        type: 'text',
        question: 'After she finished her work, she (had gone out).',
        answer: 'went out',
        explanation: 'After بييجي بعدها ماضي تام، والناحية التانية هي اللي ماضي بسيط، والمفروض هنا العكس عشان الجملة تمشي، يبقى After she had finished... she went. والمطلوب تصحيح النص التاني يبقى went out.'
      },
      {
        id: 'q2-3',
        type: 'text',
        question: 'Look at the sky! It (will) rain.',
        answer: 'is going to',
        explanation: 'Look at the sky السحابة السودا دليل مرئي قوي، فالتنبؤ بدليل بياخد is going to.'
      },
      {
        id: 'q2-4',
        type: 'text',
        question: 'He said to me that he (is) tired.',
        answer: 'was',
        explanation: 'فعل القول said ماضي، يبقى لازم نرفع الزمن جوا درجة فالمضارع is يتحول لماضي was.'
      },
      {
        id: 'q2-5',
        type: 'text',
        question: 'We (has) lived here for five years.',
        answer: 'have',
        explanation: 'ضمير الجمع We بياخد have مش has في المضارع التام.'
      },
      {
        id: 'q2-6',
        type: 'text',
        question: 'No sooner had he arrived (when) the meeting started.',
        answer: 'than',
        explanation: 'أخوات No sooner بياخدوا than دايما، اما hardly و scarcely اللي بياخدوا when.'
      },
      {
        id: 'q2-7',
        type: 'text',
        question: 'Since 2018, I (worked) in this company.',
        answer: 'have worked',
        explanation: 'Since بتدل على حدث بدأ من ٢٠١٨ ومستمر للأن، فبنستخدم مضارع تام have worked.'
      },
      {
        id: 'q2-8',
        type: 'text',
        question: 'Tomorrow the match (is start) at 7.',
        answer: 'starts',
        explanation: 'ميعاد المباراة ثابت، فالجداول الثابتة بتاخد مضارع بسيط starts (بنحط s للمفرد).'
      },
      {
        id: 'q2-9',
        type: 'text',
        question: 'She didn\'t (went) to school yesterday.',
        answer: 'go',
        explanation: 'كلمة didn\'t بيجي وراها الفعل في المصدر (أصله) المصد من went هو go.'
      },
      {
        id: 'q2-10',
        type: 'text',
        question: 'Before he went out, he (finishes) his homework.',
        answer: 'had finished',
        explanation: 'قاعدة Before بييجي وراها ماضي بسيط (went)، والتاني بيبقى ماضي تام had + PP قبلها.'
      }
    ]
  },
  {
    id: 'q3',
    title: 'السؤال الثالث: أعد كتابة الجمل باستخدام الكلمات بين الأقواس',
    questions: [
      {
        id: 'q3-1',
        type: 'text',
        question: 'She finished her homework. Then she went to bed.',
        prompt: '(After)',
        answer: 'After she had finished her homework, she went to bed.',
        explanation: 'بنحط After اللي معناها (بعد) قبل الحدث الأقدم ونحوله لماضي تام (had finished)، والحدث التاني يفضل ماضي بسيط (went).'
      },
      {
        id: 'q3-2',
        type: 'text',
        question: 'He arrived home. Then he discovered the truth.',
        prompt: '(When)',
        answer: 'When he arrived home, he discovered the truth.',
        explanation: 'When ممكن تربط حدثين ورا بعض، وبنجيب وراها الماضي البسيط (الوصول الأول ثم الاكتشاف).'
      },
      {
        id: 'q3-3',
        type: 'text',
        question: 'The bell rang. Immediately the students left.',
        prompt: '(No sooner)',
        answer: 'No sooner had the bell rung than the students left.',
        explanation: 'بنبدأ بـ No sooner وبعدها بنعمل "مقص" صيغة سؤال: نجيب had الأول وبعدين الفاعل the bell والتصريف التالت rung، ونربط الجملتين بكلمة than.'
      },
      {
        id: 'q3-4',
        type: 'text',
        question: 'Ali is planning to buy a new car.',
        prompt: '(going to)',
        answer: 'Ali is going to buy a new car.',
        explanation: 'كلمة planning بتتشال ونحط مكانها التعبير اللي بيدي معناها وهو is going to + المصدر.'
      },
      {
        id: 'q3-5',
        type: 'text',
        question: '"I am happy now," Sara said.',
        prompt: '(reported speech)',
        answer: 'Sara said that she was happy then.',
        explanation: 'بنشيل الأقواس ونربط بـ that، الضمير I يعود على سارة يبقى she، والزمن am يبقى was (ماضي)، وnow تتحول لـ then.'
      },
      {
        id: 'q3-6',
        type: 'text',
        question: 'We started living here in 2015.',
        prompt: '(since)',
        answer: 'We have lived here since 2015.',
        explanation: 'started living يعنيدأنا وعايشين لدلوقتي، فبنحولها لمضارع تام have lived وبنحط since مكان in.'
      },
      {
        id: 'q3-7',
        type: 'text',
        question: 'He studied hard, so he passed the exam.',
        prompt: '(because)',
        answer: 'He passed the exam because he studied hard.',
        explanation: 'so معناها (لذلك)، because العكس (لأن)، فبتعكس الجمل: هو نجح (عشان) هو ذاكر بجد.'
      },
      {
        id: 'q3-8',
        type: 'text',
        question: 'She ate lunch. Then she slept.',
        prompt: '(Before)',
        answer: 'Before she slept, she had eaten lunch.',
        explanation: 'Before بييجي وراها الحدث التاني (النوم) ماضي بسيط، والحدث الأول (الأكل) بيبقى ماضي تام.'
      },
      {
        id: 'q3-9',
        type: 'text',
        question: 'The workers repaired the road yesterday.',
        prompt: '(passive)',
        answer: 'The road was repaired yesterday.',
        explanation: 'في المبني للمجهول بنبدأ بالمفعول The road، والزمن ماضي فبناخد was مع المفرد، والتصريف التالت repaired.'
      },
      {
        id: 'q3-10',
        type: 'text',
        question: 'He said to me, "I will travel tomorrow."',
        prompt: '(reported speech)',
        answer: 'He told me that he would travel the next day.',
        explanation: 'said to بتتحول لـ told me، و I تتحول لـ he، والمستقبل will يبقى would، و tomorrow تتحول لـ the next day.'
      }
    ]
  },
  {
    id: 'q4',
    title: 'السؤال الرابع: اختر الزمن المناسب (ضع الفعل في الصيف الصحيح)',
    questions: [
      {
        id: 'q4-1',
        type: 'text',
        question: 'While my mother (cook), I (do) my homework.',
        answer: 'was cooking / was doing',
        explanation: 'لو الحدثين كانوا مستمرين في نفس الوقت ومفيش حد قطع التاني، الاتنين بيبقوا ماضي مستمر (was/were + v-ing).'
      },
      {
        id: 'q4-2',
        type: 'text',
        question: 'After they (finish) the match, they (go) home.',
        answer: 'had finished / went',
        explanation: 'After وراها ماضي تام had finished، والتاني ماضي بسيط went.'
      },
      {
        id: 'q4-3',
        type: 'text',
        question: 'She (live) in Assiut since she was born.',
        answer: 'has lived',
        explanation: 'Since بتربط مضارع تام (has lived) قبلها، وماضي بسيط (was) بعدها.'
      },
      {
        id: 'q4-4',
        type: 'text',
        question: 'Look! The car (crash).',
        answer: 'is going to crash',
        explanation: 'الدليل الواضح قدام عينك في كلمة Look بياخد is going to.'
      },
      {
        id: 'q4-5',
        type: 'text',
        question: 'Yesterday at 8 pm, we (watch) a film.',
        answer: 'were watching',
        explanation: 'لو حددلك وقت معين في الماضي (الساعة ٨ امبارح) مش امبارح وبس، يبقى لازم ماضي مستمر were watching.'
      },
      {
        id: 'q4-6',
        type: 'text',
        question: 'By the time I arrived, they (leave).',
        answer: 'had left',
        explanation: 'زي before بييجي وراها ماضي بسيط، والناحية التانية ماضي تام had left.'
      },
      {
        id: 'q4-7',
        type: 'text',
        question: 'He thinks his team (win).',
        answer: 'will win',
        explanation: 'التنبؤ مع كلمة thinks بدون ذكر دليل بياخد will + المصدر.'
      },
      {
        id: 'q4-8',
        type: 'text',
        question: 'We (travel) to Alex tomorrow. We have already booked the hotel.',
        answer: 'are travelling',
        explanation: 'طالما booked حجز وكله تمام يبقى ترتيبات مؤكدة، ودي بتاخد مضارع مستمر are travelling.'
      },
      {
        id: 'q4-9',
        type: 'text',
        question: 'Since last week, he (be) ill.',
        answer: 'has been',
        explanation: 'Since وراها نقطة البداية (الاسبوع اللي فات)، يبقى الزمن مضارع تام، التصريف التالت من be هو been.'
      },
      {
        id: 'q4-10',
        type: 'text',
        question: 'No sooner had I opened the door than I (see) the surprise.',
        answer: 'saw',
        explanation: 'No sooner النص الاولاني ماضي تام (had + PP)، النص بعد than بيكون ماضي بسيط فالتصريف التاني من see هو saw.'
      }
    ]
  },
  {
    id: 'q5',
    title: 'السؤال الخامس: حول للمباشر وغير المباشر',
    questions: [
      {
        id: 'q5-1',
        type: 'text',
        question: 'Ali said, "I can swim well."',
        answer: 'Ali said that he could swim well.',
        explanation: 'الـ said فضلت said، والـ I بقت he عائدة علي علي، والـ can اتحولت للماضي could.'
      },
      {
        id: 'q5-2',
        type: 'text',
        question: 'Mona said to Nada, "I will help you tomorrow."',
        answer: 'Mona told Nada that she would help her the next day.',
        explanation: 'said to بقت told، و I بقت she، و you بقت her، و will بقت would، و tomorrow بقت the next day.'
      },
      {
        id: 'q5-3',
        type: 'text',
        question: 'Father said, "We are watching TV now."',
        answer: 'Father said that they were watching TV then.',
        explanation: 'الـ We بتتحول لـ they، والمضارع المستمر are watching يبقى ماضي مستمر were watching، و now أصبحت then.'
      },
      {
        id: 'q5-4',
        type: 'text',
        question: 'The teacher said to the students, "Don’t waste your time."',
        answer: 'The teacher told the students not to waste their time.',
        explanation: 'في الجملة الأمرية المنفية، بنشيل Don\'t ونربط بـ not to ونحط المصدر، و your time بتاعهم هما تبقى their time.'
      },
      {
        id: 'q5-5',
        type: 'text',
        question: 'Omar said, "I visited Cairo last year."',
        answer: 'Omar said that he had visited Cairo the previous year.',
        explanation: 'الزمن جوا كان ماضي بسيط visited، نرجعه لأقدم منه يبقى ماضي تام had visited، والكلمة الدالة last year تبقى the previous year.'
      }
    ]
  },
  {
    id: 'q6',
    title: 'السؤال السادس: القطعة',
    passage: 'Last year, Ahmed travelled to Cairo with his family. After they had arrived at the hotel, they went to visit the Egyptian Museum. Ahmed had never seen such amazing monuments before. While they were walking inside the museum, Ahmed lost his bag. Fortunately, a worker found it and gave it back to him.',
    questions: [
      {
        id: 'q6-1',
        type: 'text',
        question: 'Where did Ahmed travel?',
        answer: 'He travelled to Cairo.',
        explanation: 'موجودة صريحة في السطر الأول: Ahmed travelled to Cairo.'
      },
      {
        id: 'q6-2',
        type: 'text',
        question: 'What happened while they were walking in the museum?',
        answer: 'Ahmed lost his bag.',
        explanation: 'موجودة في السطر التالت: While they were walking. Ahmed lost his bag.'
      },
      {
        id: 'q6-3',
        type: 'text',
        question: 'Had Ahmed seen such monuments before?',
        answer: 'No, he hadn’t.',
        explanation: 'موجودة بالنفي في القطعة: Ahmed had never seen...'
      },
      {
        id: 'q6-A',
        type: 'mcq',
        question: 'Ahmed travelled with his ..........',
        options: ['friends', 'family', 'teacher', 'cousins'],
        answer: 'family',
        explanation: 'أول جملة بتقول with his family.'
      },
      {
        id: 'q6-B',
        type: 'mcq',
        question: 'A .......... found Ahmed’s bag.',
        options: ['doctor', 'worker', 'driver', 'player'],
        answer: 'worker',
        explanation: 'أخر جملة بتقول Fortunately, a worker found it.'
      }
    ]
  },
  {
    id: 'q7',
    title: 'السؤال السابع: الترجمة',
    questions: [
      {
        id: 'q7-1',
        type: 'text',
        question: 'كنت قد انتهيت من واجبي قبل أن يرن الهاتف.',
        answer: 'I had finished my homework before the phone rang.',
        explanation: 'حدثين في الماضي الأقدم (انتهاء الواجب) فبياخد ماضي تام.'
      },
      {
        id: 'q7-2',
        type: 'text',
        question: 'نحن نعيش هنا منذ عشر سنوات.',
        answer: 'We have lived here for ten years.',
        explanation: 'لمدة يعني for والزمن مضارع تام.'
      },
      {
        id: 'q7-3',
        type: 'text',
        question: 'انظر إلى السحاب! سوف تمطر.',
        answer: 'Look at the clouds! It is going to rain.',
        explanation: 'التنبؤ بناءً على السحاب بياخد is going to.'
      },
      {
        id: 'q7-4',
        type: 'text',
        question: 'قال أحمد إنه كان متعبًا.',
        answer: 'Ahmed said that he was tired.',
        explanation: 'جملة غير مباشر عادية وفعل القول ماضي، يبقى نستخدم was.'
      },
      {
        id: 'q7-5',
        type: 'text',
        question: 'غدًا ستبدأ المباراة الساعة الخامسة.',
        answer: 'Tomorrow the match starts at five.',
        explanation: 'مواعيد ثابتة بتاخد مضارع بسيط للخطط.'
      }
    ]
  },
  {
    id: 'q8',
    title: 'السؤال الثامن: البراجراف',
    questions: [
      {
        id: 'q8-1',
        type: 'text',
        question: 'Write a paragraph of EIGHT sentences about: "A happy day in your life". You can use: ( when – after – because – yesterday – suddenly – finally )',
        answer: 'A happy day in my life was my last birthday. Yesterday, my family prepared a big party for me. After my friends had arrived, we started playing games and eating delicious food. My father bought me a beautiful gift because I had got high marks at school. Suddenly, my uncle came with a big cake. We were very happy and took many photos together. Finally, we watched a funny film and enjoyed our time a lot. It was one of the happiest days in my life.',
        explanation: 'دي إجابة مقترحة بتستخدم الزمن الصح (الماضي البسيط للقصص والماضي التام لترتيب الأحداث).'
      }
    ]
  }
];
