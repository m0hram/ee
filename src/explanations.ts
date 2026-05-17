export interface DetailedLesson {
    id: string;
    title: string;
    sections: {
        subtitle?: string;
        content: string[];
    }[];
}

export const detailedLessons: DetailedLesson[] = [
    {
        id: 'past_simple',
        title: 'الماضي البسيط (Past Simple)',
        sections: [
            {
                subtitle: 'يعني إيه؟',
                content: ['حدث حصل وخلص خلاص.', 'زي: أكلت نمت لعبت كل ده خلص.']
            },
            {
                subtitle: 'الشكل المثبت',
                content: ['فاعل + فعل ماضي', 'مثال: Ali played football. (علي لعب كورة.)']
            },
            {
                subtitle: 'النفي',
                content: ["بدل الفعل الماضي نحط: didn't + مصدر", "مثال: Ali didn't play football."]
            },
            {
                subtitle: 'السؤال',
                content: ["Did + فاعل + مصدر؟", "Did Ali play football?", "ليه رجعنا الفعل مصدر؟ عشان did هو اللي أخد الماضي."]
            },
            {
                subtitle: 'الكلمات اللي تكشفه',
                content: ["yesterday", "ago", "last week", "in 2010"]
            },
            {
                subtitle: 'المبني للمجهول (Passive)',
                content: ["يعني مش مهم مين عمل الحاجة.", "الشكل: was/were + P.P", "مثال: The car was repaired. (العربية اتصلحت.)"]
            }
        ]
    },
    {
        id: 'past_perfect',
        title: 'الماضي التام (Past Perfect)',
        sections: [
            {
                subtitle: 'الشرح',
                content: ["ده أهم زمن في الإنجليزي 😄🔥", "فكرته ببساطة عندك حدثين في الماضي. واحد حصل الأول. واحد حصل بعده.", "الأول ياخد: had + P.P", "مثال: After Ali had eaten, he slept.", "مين حصل الأول؟ الأكل (had eaten)"]
            },
            {
                subtitle: 'قاعدة الامتحان الذهبية 🔥',
                content: ["أول حدث = Past Perfect", "تاني حدث = Past Simple"]
            },
            {
                subtitle: 'الروابط المهمة',
                content: [
                    "after ➡️ had + P.P", 
                    "before ➡️ ماضي بسيط (الناحية التانية had + P.P)", 
                    "as soon as ➡️ had + P.P",
                    "مثال: After she had studied, she slept."
                ]
            },
            {
                subtitle: 'No sooner (قاعدة رخمة 😄)',
                content: [
                    "الشكل: No sooner had + فاعل + P.P than + ماضي بسيط (على هيئة سؤال المقلوب)",
                    "مثال: No sooner had he arrived than the class started."
                ]
            },
            {
                subtitle: 'Hardly / Scarcely',
                content: [
                    "نفس الفكرة بس بدل than نحط when",
                    "Hardly had he arrived when the class started."
                ]
            }
        ]
    },
    {
        id: 'past_continuous',
        title: 'الماضي المستمر (Past Continuous)',
        sections: [
            {
                subtitle: 'المعنى والشكل',
                content: ["يعني حدث كان شغال وقت معين في الماضي.", "الشكل: was/were + V-ing", "مثال: I was watching TV."]
            },
            {
                subtitle: 'While / As',
                content: ["بعدهم غالبًا: was/were + V-ing", "مثال: While I was studying, my friend called me.", "أنا كنت بذاكر وفجأة صاحبي كلمني."]
            }
        ]
    },
    {
        id: 'present_perfect',
        title: 'المضارع التام (Present Perfect)',
        sections: [
            {
                subtitle: 'المعنى والشكل',
                content: ["ده معناه: حدث حصل ولسه أثره موجود.", "الشكل: have/has + P.P", "مثال: I have finished my homework.", "يعني خلصت الواجب ولسه تأثيره موجود."]
            },
            {
                subtitle: 'since / for',
                content: ["since ➡️ نقطة بداية الوقت (since 2010)", "for ➡️ مدة (for 5 years)"]
            }
        ]
    },
    {
        id: 'future',
        title: 'المستقبل (Future Forms)',
        sections: [
            {
                subtitle: 'Will',
                content: ["يستخدم في:", "✅ قرار سريع", "✅ توقع بدون دليل", "مثال: I think Egypt will win."]
            },
            {
                subtitle: 'Going to',
                content: ["تستخدم لما:", "✅ عندك خطة أو نية مسبقة", "✅ أو فيه دليل واضح", "مثال: Look at the clouds! It is going to rain. (شايف السحاب بعينك)"]
            },
            {
                subtitle: 'الفرق بينهم 🔥',
                content: ["will ➡️ بدون دليل / قرار سريع", "going to ➡️ بدليل / خطة"]
            },
            {
                subtitle: 'المضارع المستمر للمستقبل (Present Continuous)',
                content: ["يعني مرتب للحاجة خلاص (في ترتيبات).", "We are travelling tomorrow."]
            },
            {
                subtitle: 'المضارع البسيط للمستقبل (Present Simple)',
                content: ["للجداول والمواعيد الثابتة.", "The train leaves at 7."]
            }
        ]
    },
    {
        id: 'direct_indirect',
        title: 'المباشر وغير المباشر',
        sections: [
            {
                subtitle: 'يعني إيه؟',
                content: ["يعني بننقل كلام حد.", "مباشر: Ali said, 'I am tired.'", "غير مباشر: Ali said that he was tired."]
            },
            {
                subtitle: 'أهم قاعدة 🔥',
                content: ["said to ➡️ told", "He said to me ➡️ He told me"]
            },
            {
                subtitle: 'تحويل الأزمنة',
                content: ["am/is/are ➡️ was/were", "will ➡️ would", "can ➡️ could"]
            },
            {
                subtitle: 'تحويل الظروف',
                content: ["now ➡️ then", "today ➡️ that day", "tomorrow ➡️ the next day"]
            }
        ]
    },
    {
        id: 'golden_rules',
        title: 'قواعد هامة وشجرة الحل',
        sections: [
            {
                subtitle: 'قاعدة V-ing المهمة 🔥',
                content: ["لو after أو before مفيش بعدهم فاعل: يبقى نحط V-ing", "مثال: After finishing her work, she slept."]
            },
            {
                subtitle: 'شجرة الحل السريع 😄🔥',
                content: [
                    "فيه كام حدث؟",
                    "حدث واحد ➡️ Past Simple (ماضي بسيط)",
                    "حدثين ➡️ الأول Past Perfect (ماضي تام)",
                    "فيه مدة ولسه مستمر؟ ➡️ Present Perfect (مضارع تام)",
                    "فيه دليل؟ ➡️ going to",
                    "مفيش دليل؟ ➡️ will"
                ]
            },
            {
                subtitle: 'أهم حفظة الامتحان 😄🔥',
                content: [
                    "V2 = Past Simple",
                    "had + P.P = Past Perfect",
                    "have/has + P.P = Present Perfect",
                    "will = بدون دليل",
                    "going to = دليل أو خطة"
                ]
            }
        ]
    }
];
