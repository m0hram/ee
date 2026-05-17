import { useState, useEffect } from 'react';
import { definitions, lists, categories, mcqs } from './data';
import { examSections, MCQQuestion, TextQuestion } from './examData';
import { detailedLessons } from './explanations';
import { Moon, Sun, BookType, Printer, Menu, LayoutGrid, BrainCircuit, CheckCircle2, XCircle, FileText, RotateCcw, List as ListIcon, BookOpen } from 'lucide-react';

type Theme = 'light' | 'dark' | 'natural';
type ViewMode = 'study' | 'mcq' | 'mcq-solved' | 'exam' | 'exam-solved' | 'detailed';

export default function App() {
  const [theme, setTheme] = useState<Theme>('natural');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isStudyMode, setIsStudyMode] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('study');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [revealedExamAnswers, setRevealedExamAnswers] = useState<Record<string, boolean>>({});
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);

  useEffect(() => {
    // Apply theme to body
    document.body.className = theme;
    if (theme === 'natural') {
        document.body.style.backgroundColor = '#f4efe6';
        document.body.style.color = '#4a443f';
    } else if (theme === 'dark') {
        document.body.style.backgroundColor = '#0f172a';
        document.body.style.color = '#f8fafc';
    } else {
        document.body.style.backgroundColor = '#f8fafc';
        document.body.style.color = '#0f172a';
    }
  }, [theme]);

  useEffect(() => {
    setRevealedItems({});
  }, [isStudyMode, activeCategory]);

  const handlePrint = () => {
    window.print();
  };

  const filteredDefs = activeCategory === 'all'
    ? definitions
    : definitions.filter(d => categories.find(c => c.id === activeCategory)?.defIds.includes(d.id));

  const filteredLists = activeCategory === 'all'
    ? lists
    : lists.filter(l => categories.find(c => c.id === activeCategory)?.listIds.includes(l.id));

  const filteredMcqs = activeCategory === 'all'
    ? mcqs
    : mcqs.filter(m => categories.find(c => c.id === activeCategory)?.mcqIds?.includes(m.id?.toString()));

  const getCategoryItemStyle = (isActive: boolean) => {
    const base = "px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 text-[14px] font-bold border flex justify-between items-center w-full text-left";
    if (theme === 'natural') {
      return isActive 
        ? `${base} bg-[#e8e1d9] border-[#e8e1d9] text-[#2d2926]` 
        : `${base} border-transparent text-[#8c8279] hover:bg-[#e8e1d9]/50`;
    }
    if (theme === 'light') {
      return isActive 
        ? `${base} bg-blue-50 border-blue-200 text-blue-700` 
        : `${base} border-transparent text-slate-500 hover:bg-slate-100`;
    }
    return isActive 
        ? `${base} bg-slate-800 border-slate-700 text-slate-200` 
        : `${base} border-transparent text-slate-400 hover:bg-slate-800`;
  };

  const renderFormattedArabic = (text: string) => {
    if (!text.includes('|') && !text.includes(':')) {
        return <p className="font-medium text-[16px] leading-relaxed mb-1" dir="rtl">{text}</p>;
    }
    
    if (text.includes('|')) {
        return (
            <div className="flex flex-col gap-2 mt-3">
                {text.split('|').map((part, i) => {
                    const [key, ...rest] = part.split(':');
                    if (rest.length > 0) {
                        return (
                            <div key={i} className={`flex items-start gap-2 p-3 rounded-xl border ${theme === 'natural' ? 'bg-white border-[#e8e1d9]' : 'bg-black/5 dark:bg-white/5 border-current border-opacity-10 shadow-sm'}`}>
                                <span className={`font-bold shrink-0 ${theme === 'natural' ? 'text-[#c9846d]' : 'text-blue-500'}`}>{key.trim()}:</span>
                                <span className="font-medium flex-1 text-[15px] pt-[1px]" dir="auto">{rest.join(':').trim()}</span>
                            </div>
                        );
                    }
                    return (
                        <div key={i} className={`p-3 rounded-xl border ${theme === 'natural' ? 'bg-white border-[#e8e1d9]' : 'bg-black/5 dark:bg-white/5 border-current border-opacity-10 shadow-sm'} font-medium text-[15px]`}>
                            {part.trim()}
                        </div>
                    );
                })}
            </div>
        );
    }

    if (text.includes(':')) {
        const parts = text.split(':');
        const key = parts[0];
        const rest = parts.slice(1).join(':');
        return (
             <div className="leading-relaxed mt-1">
                <span className={`font-bold ${theme === 'natural' ? 'text-[#c9846d]' : 'text-blue-500'}`}>{key.trim()}: </span>
                <span className="font-medium text-[16px]" dir="auto">{rest.trim()}</span>
             </div>
        );
    }
    
    return <p className="font-medium text-[16px] leading-relaxed mb-1" dir="rtl">{text}</p>;
  };

  const getIconForTitle = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('past')) return '⏪';
    if (t.includes('present')) return '▶️';
    if (t.includes('future') || t.includes('will') || t.includes('going to')) return '⏩';
    if (t.includes('direct') || t.includes('speech') || t.includes('reporting')) return '💬';
    if (t.includes('rule') || t.includes('tree')) return '🌳';
    if (t.includes('form') || t.includes('passive')) return '🏗️';
    if (t.includes('keyword') || t.includes('word') || t.includes('time')) return '🔑';
    if (t.includes('link') || t.includes('conjunction') || t.includes('vs')) return '🔗';
    return '💡';
  };

  return (
    <div className={`min-h-screen ${theme === 'natural' ? 'font-sans selection:bg-[#c9846d]/30' : 'font-sans selection:bg-blue-500/30'}`} dir="rtl">
        {/* Top Navigation */}
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
            theme === 'natural' ? 'bg-[#f4efe6]/80 backdrop-blur-xl border-b border-[#e8e1d9]' : 
            theme === 'light' ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200' : 
            'bg-slate-900/80 backdrop-blur-xl border-b border-slate-800'
        }`}>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5">
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    theme === 'natural' ? 'bg-[#c9846d] text-white' : 'bg-blue-500 text-white'
                }`}>
                  <BookType className="w-4 h-4" />
                </div>
                <h1 className={`text-xl font-bold tracking-tight ${theme === 'natural' ? 'text-[#2d2926]' : ''}`}>
                    ملخص ليلة الامتحان
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setTheme(t => t === 'natural' ? 'light' : t === 'light' ? 'dark' : 'natural')}
                className={`p-2 rounded-lg transition-colors ${
                    theme === 'natural' ? 'hover:bg-[#e8e1d9]' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {theme === 'natural' ? <Sun className="w-5 h-5" /> : theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              <button 
                onClick={handlePrint}
                className={`p-2 rounded-lg transition-colors hidden md:block ${
                    theme === 'natural' ? 'hover:bg-[#e8e1d9]' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Printer className="w-5 h-5" />
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-[1400px] mx-auto pt-16 flex">
            {/* Overlay */}
            {isSidebarOpen && (
              <div 
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}

            {/* Sidebar */}
            <aside className={`fixed lg:sticky top-16 h-[calc(100vh-4rem)] w-[280px] shrink-0 z-40 transition-transform duration-300 lg:translate-x-0 ${
                isSidebarOpen ? 'translate-x-0' : 'translate-x-[100%]'
            } flex flex-col ${
                theme === 'natural' ? 'bg-[#f4efe6] lg:bg-transparent border-l border-[#e8e1d9]' : 
                theme === 'light' ? 'bg-white lg:bg-transparent border-l border-slate-200' : 
                'bg-slate-900 lg:bg-transparent border-l border-slate-800'
            }`}>
                <div className="p-6 flex-1 overflow-y-auto print:hidden">
                    <h3 className={`text-[11px] uppercase tracking-widest font-bold mb-4 px-2 ${theme === 'natural' ? 'text-[#8c8279]' : 'opacity-60'}`}>وحدات الدراسة</h3>
                    
                    <div className="flex flex-col gap-2 mb-8">
                        <button 
                            onClick={() => { setViewMode('study'); setActiveCategory('all'); setIsSidebarOpen(false); }} 
                            className={getCategoryItemStyle(viewMode === 'study' && activeCategory === 'all')}
                        >
                            <div className="flex items-center gap-2">
                                <LayoutGrid className="w-4 h-4 opacity-70" />
                                <span>كل الوحدات</span>
                            </div>
                        </button>
                        
                        {categories.map(c => {
                            const count = c.defIds.length + c.listIds.length;
                            if (count === 0) return null;
                            return (
                                <button 
                                    key={c.id} 
                                    onClick={() => { setViewMode('study'); setActiveCategory(c.id); setIsSidebarOpen(false); }} 
                                    className={getCategoryItemStyle(viewMode === 'study' && activeCategory === c.id)}
                                >
                                    <span>{c.title}</span>
                                    <span className="text-[11px] opacity-60 font-bold" dir="ltr">{count}</span>
                                </button>
                            )
                        })}
                    </div>

                    <h3 className={`text-[11px] uppercase tracking-widest font-bold mb-4 px-2 mt-8 ${theme === 'natural' ? 'text-[#8c8279]' : 'opacity-60'}`}>الامتحان الشامل</h3>
                    
                    <div className="flex flex-col gap-2 mb-8">
                        <button 
                            onClick={() => { setViewMode('exam'); setIsSidebarOpen(false); }} 
                            className={getCategoryItemStyle(viewMode === 'exam' || viewMode === 'exam-solved')}
                        >
                            <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 opacity-70" />
                            <span>امتحان شامل 🔥</span>
                            </div>
                            <span className="text-[11px] opacity-60 font-bold" dir="ltr">NEW</span>
                        </button>
                    </div>

                    <h3 className={`text-[11px] uppercase tracking-widest font-bold mb-4 px-2 mt-8 ${theme === 'natural' ? 'text-[#8c8279]' : 'opacity-60'}`}>شرح تفصيلي للمنهج</h3>
                    <div className="flex flex-col gap-2 mb-8">
                        {detailedLessons.map(lesson => (
                            <button
                                key={lesson.id}
                                onClick={() => { setViewMode('detailed'); setActiveCategory(lesson.id); setIsSidebarOpen(false); }}
                                className={getCategoryItemStyle(viewMode === 'detailed' && activeCategory === lesson.id)}
                            >
                                <div className="flex items-center gap-2">
                                    <BookOpen className="w-4 h-4 opacity-70" />
                                    <span>{lesson.title}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {mcqs.length > 0 && (
                      <>
                        <h3 className={`text-[11px] uppercase tracking-widest font-bold mb-4 px-2 mt-8 ${theme === 'natural' ? 'text-[#8c8279]' : 'opacity-60'}`}>اختبارات تدريبية</h3>
                
                        <div className="flex flex-col gap-2 mb-8">
                            <button 
                                onClick={() => { setViewMode('mcq'); setActiveCategory('all'); setIsSidebarOpen(false); }} 
                                className={getCategoryItemStyle(viewMode === 'mcq' && activeCategory === 'all')}
                            >
                                <div className="flex items-center gap-2">
                                <LayoutGrid className="w-4 h-4 opacity-70" />
                                <span>كل الأسئلة</span>
                                </div>
                                <span className="text-[11px] opacity-60 font-bold" dir="ltr">{mcqs.length}</span>
                            </button>
                            
                            {categories.filter(c => c.mcqIds && c.mcqIds.length > 0).map(c => (
                                <button 
                                key={`mcq-${c.id}`} 
                                onClick={() => { setViewMode('mcq'); setActiveCategory(c.id); setIsSidebarOpen(false); }} 
                                className={getCategoryItemStyle(viewMode === 'mcq' && activeCategory === c.id)}
                                >
                                <span>{c.title}</span>
                                <span className="text-[11px] opacity-60 font-bold" dir="ltr">{c.mcqIds!.length}</span>
                                </button>
                            ))}
                        </div>

                        <h3 className={`text-[11px] uppercase tracking-widest font-bold mb-4 px-2 mt-8 ${theme === 'natural' ? 'text-[#8c8279]' : 'opacity-60'}`}>مراجعة الأجوبة</h3>
                
                        <div className="flex flex-col gap-2 pb-32">
                          <button 
                              onClick={() => { setViewMode('mcq-solved'); setActiveCategory('all'); setIsSidebarOpen(false); }} 
                              className={getCategoryItemStyle(viewMode === 'mcq-solved' && activeCategory === 'all')}
                          >
                              <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 opacity-70" />
                              <span>أسئلة محلولة</span>
                              </div>
                              <span className="text-[11px] opacity-60 font-bold" dir="ltr">{mcqs.length}</span>
                          </button>
                        
                          {categories.filter(c => c.mcqIds && c.mcqIds.length > 0).map(c => (
                              <button 
                              key={`mcq-solved-${c.id}`} 
                              onClick={() => { setViewMode('mcq-solved'); setActiveCategory(c.id); setIsSidebarOpen(false); }} 
                              className={getCategoryItemStyle(viewMode === 'mcq-solved' && activeCategory === c.id)}
                              >
                              <span>{c.title}</span>
                              <span className="text-[11px] opacity-60 font-bold" dir="ltr">{c.mcqIds!.length}</span>
                              </button>
                          ))}
                        </div>
                      </>
                    )}

                </div>

                <div className={`p-6 m-6 rounded-2xl relative overflow-hidden print:hidden ${
                    theme === 'natural' ? 'bg-[#e8e1d9] text-[#4a443f]' : 
                    theme === 'light' ? 'bg-blue-50 text-blue-900' : 
                    'bg-slate-800 text-slate-200'
                }`}>
                    <BrainCircuit className="absolute left-[-16px] bottom-[-16px] w-20 h-20 opacity-10" />
                    <p className="text-xs opacity-90 font-bold uppercase tracking-wider mb-2">نصيحة سريعة</p>
                    <p className="text-sm font-medium leading-relaxed">
                    {viewMode === 'study' ? 'ركز على قسم واحد في المرة. اقرأ القاعدة، ثم تذكر الأمثلة.' : viewMode === 'mcq' ? 'اختبر نفسك في القواعد بأسئلة اختيار من متعدد.' : 'راجع الأجوبة الصحيحة لتثبيت المعلومات والمفاهيم بطريقة أسرع.'}
                    </p>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
                <div className="max-w-4xl mx-auto p-6 md:p-10 lg:p-12">
                    <div className="mb-12 print:mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-current border-opacity-10 pb-6 print:border-none">
                        <div>
                            <h2 className={`text-3xl font-extrabold mb-2 ${theme === 'natural' ? 'text-[#2d2926]' : 'font-serif'}`}>
                                {viewMode === 'exam' || viewMode === 'exam-solved' 
                                    ? 'امتحان شامل 🔥' 
                                    : viewMode === 'detailed'
                                        ? detailedLessons.find(l => l.id === activeCategory)?.title || 'شرح تفصيلي'
                                        : activeCategory === 'all' 
                                            ? (viewMode === 'study' ? 'دليل القواعد كامل' : viewMode === 'mcq' ? 'اختبار عام' : 'أسئلة مجابة') 
                                            : categories.find(c => c.id === activeCategory)?.title}
                            </h2>
                            <p className={`font-medium ${theme === 'natural' ? 'text-[#8c8279] text-sm' : 'opacity-70'}`}>
                                {viewMode === 'exam' || viewMode === 'exam-solved' 
                                    ? examSections.flatMap(s => s.questions).length + ' سؤال شامل'
                                    : viewMode === 'detailed'
                                        ? detailedLessons.find(l => l.id === activeCategory)?.sections.length + ' أقسام الشرح'
                                        : (viewMode === 'study' ? (filteredDefs.length + filteredLists.length) + ' عناصر' : filteredMcqs.length + ' سؤال')} في هذه الوحدة.
                            </p>
                        </div>
                    </div>

                    {viewMode === 'detailed' ? (
                        <div className="space-y-8">
                            {detailedLessons.filter(l => l.id === activeCategory).map(lesson => (
                                <div key={lesson.id} className={`p-8 rounded-3xl border transition-shadow duration-300 ${
                                    theme === 'natural' ? 'bg-[#fdfaf6] border-[#e8e1d9] shadow-sm' : 'bg-black/5 dark:bg-white/5 border-current/10'
                                }`}>
                                   {lesson.sections.map((sec, i) => (
                                        <div key={i} className={`mb-10 last:mb-0 pb-8 last:pb-0 ${i !== lesson.sections.length - 1 ? (theme === 'natural' ? 'border-b border-[#e8e1d9]/60' : 'border-b border-current/10') : ''}`}>
                                            {sec.subtitle && (
                                                <h3 className={`font-extrabold text-2xl mb-6 flex items-center gap-3 ${theme === 'natural' ? 'text-[#c9846d]' : 'text-blue-500'}`}>
                                                    <span className="opacity-70 text-2xl">⚡</span> 
                                                    {sec.subtitle}
                                                </h3>
                                            )}
                                            <div className="space-y-3 pl-4 border-r-4 border-current/10 dark:border-current/20 pr-4 rounded-lg bg-black/[0.01]">
                                                {sec.content.map((line, j) => (
                                                    <p key={j} className="font-bold text-[18px] leading-relaxed" dir="rtl">{line}</p>
                                                ))}
                                            </div>
                                        </div>
                                   ))}
                                </div>
                            ))}
                        </div>
                    ) : viewMode === 'exam' || viewMode === 'exam-solved' ? (
                        <div className="space-y-12">
                            {viewMode === 'exam' && (
                                <div className="pb-4">
                                    <button 
                                        onClick={() => { setViewMode('exam-solved'); setIsExamSubmitted(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                        className={`w-full p-4 bg-blue-600 rounded-xl font-extrabold text-lg text-white transition-transform hover:scale-[1.01] active:scale-[0.99] flex flex-col items-center justify-center gap-2 ${
                                            theme === 'natural' ? '!bg-[#7e9680]' : ''
                                        }`}
                                    >
                                        <CheckCircle2 className="w-5 h-5 opacity-80" />
                                        سلم الامتحان وأظهر كل الإجابات دفعة واحدة
                                    </button>
                                </div>
                            )}
                            {viewMode === 'exam-solved' && (
                                <div className={`p-6 rounded-2xl border-2 font-bold flex flex-col md:flex-row items-center justify-between gap-4 ${
                                    theme === 'natural' ? 'bg-[#c9846d]/10 border-[#c9846d] text-[#c9846d]' : 'bg-blue-50 border-blue-500 text-blue-700'
                                }`}>
                                    <div className="flex bg-transparent items-center gap-3">
                                        <CheckCircle2 className="w-8 h-8" />
                                        <span className="text-xl">النتيجة: {
                                            examSections.flatMap(s => s.questions).filter(q => {
                                                const userA = examAnswers[q.id] || '';
                                                return userA.trim().toLowerCase() === q.answer.trim().toLowerCase() || (q.type === 'mcq' && userA === q.answer);
                                            }).length
                                        } / {examSections.flatMap(s => s.questions).length}</span>
                                    </div>
                                    <button 
                                        onClick={() => { setViewMode('exam'); setExamAnswers({}); setIsExamSubmitted(false); }}
                                        className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${
                                            theme === 'natural' ? 'bg-[#c9846d] text-white hover:bg-[#a66a55]' : 'bg-blue-600 text-white hover:bg-blue-700'
                                        }`}
                                    >
                                        <RotateCcw className="w-5 h-5" />
                                        إعادة الامتحان
                                    </button>
                                </div>
                            )}

                            {examSections.map(section => (
                                <div key={section.id} className="space-y-6">
                                    <h3 className={`text-2xl font-extrabold pb-2 border-b-2 ${
                                        theme === 'natural' ? 'border-[#e8e1d9] text-[#2d2926]' : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                                    }`}>{section.title}</h3>
                                    
                                    {section.passage && (
                                        <div className={`p-6 rounded-2xl mb-6 font-medium text-lg leading-relaxed ${
                                            theme === 'natural' ? 'bg-[#fdfaf6] border border-[#e8e1d9]/50 text-[#4a443f]' : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                                        }`} dir="ltr">
                                            {section.passage}
                                        </div>
                                    )}

                                    <div className="space-y-6">
                                        {section.questions.map((q, qIndex) => {
                                            const isAnswered = examAnswers[q.id] !== undefined || viewMode === 'exam-solved';
                                            const userAns = examAnswers[q.id] || '';
                                            const isRevealed = viewMode === 'exam-solved' || revealedExamAnswers[q.id];
                                            
                                            // Soft string matching for text inputs: strip punctuation, extra spaces, and lowercase
                                            const normalizeText = (text: string) => text.toLowerCase().replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
                                            const isCorrectText = normalizeText(userAns) === normalizeText(q.answer);

                                            const isCorrectChoice = q.type === 'mcq' && (userAns === q.answer || (q as MCQQuestion).options[parseInt(userAns)] === q.answer || userAns === q.answer);

                                            return (
                                                <div key={q.id} className={`p-6 rounded-2xl border transition-all ${
                                                    theme === 'natural' ? 'bg-white border-[#e8e1d9]' : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                                                }`}>
                                                    <div className="flex gap-4 mb-4" dir="rtl">
                                                        <span className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black ${
                                                            theme === 'natural' ? 'bg-[#c9846d]/10 text-[#c9846d]' : 'bg-blue-100 text-blue-700 dark:bg-slate-800 dark:text-blue-400'
                                                        }`}>
                                                            {qIndex + 1}
                                                        </span>
                                                        <h4 className={`text-lg font-bold pt-1 flex-1 ${theme === 'natural' ? 'text-[#2d2926]' : ''}`} dir="ltr">
                                                            {q.question} {q.type === 'text' && q.prompt && <span className="opacity-70 text-sm ml-2"> {q.prompt}</span>}
                                                        </h4>
                                                    </div>

                                                    {q.type === 'mcq' ? (
                                                        <div className="space-y-3 mt-4">
                                                            {(q as MCQQuestion).options.map((opt, i) => {
                                                                const isSelected = userAns === opt;
                                                                const isCorrectOpt = opt === q.answer;
                                                                
                                                                let optStyle = `w-full text-left p-4 rounded-xl border-2 font-medium transition-all `;
                                                                
                                                                if (!isRevealed) {
                                                                    optStyle += isSelected
                                                                        ? (theme === 'natural' ? 'border-[#c9846d] bg-[#c9846d]/5 text-[#c9846d]' : 'border-blue-500 bg-blue-50 text-blue-700')
                                                                        : (theme === 'natural' ? 'border-[#e8e1d9] hover:border-[#c9846d]/50' : 'border-slate-200 dark:border-slate-700 hover:border-blue-300');
                                                                } else {
                                                                    if (isCorrectOpt) {
                                                                        optStyle += theme === 'natural' ? 'border-[#7e9680] bg-[#7e9680]/10 text-[#7e9680]' : 'border-green-500 bg-green-50 text-green-700';
                                                                    } else if (isSelected) {
                                                                        optStyle += theme === 'natural' ? 'border-[#c9846d] bg-[#c9846d]/10 text-[#c9846d]' : 'border-red-500 bg-red-50 text-red-700';
                                                                    } else {
                                                                        optStyle += 'border-transparent opacity-50';
                                                                    }
                                                                }

                                                                return (
                                                                    <button
                                                                        key={i}
                                                                        disabled={isRevealed}
                                                                        onClick={() => {
                                                                            setExamAnswers(prev => ({...prev, [q.id]: opt}));
                                                                            if (opt === q.answer) {
                                                                                setRevealedExamAnswers(prev => ({...prev, [q.id]: true}));
                                                                            }
                                                                        }}
                                                                        className={optStyle}
                                                                        dir="ltr"
                                                                    >
                                                                        <span className="inline-block w-8 font-bold opacity-60">{['A','B','C','D'][i]}.</span>
                                                                        <span className={isSelected || isCorrectOpt ? 'font-bold' : ''}>{opt}</span>
                                                                    </button>
                                                                )
                                                            })}
                                                        </div>
                                                    ) : (
                                                        <div className="mt-4">
                                                            {!isRevealed ? (
                                                                section.id === 'q8' ? (
                                                                    <textarea 
                                                                        className={`w-full p-4 rounded-xl border-2 transition-all font-medium text-lg min-h-[150px] resize-y ${
                                                                            theme === 'natural' ? 'bg-[#fdfaf6] border-[#e8e1d9] focus:border-[#7e9680] outline-none text-[#4a443f]' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 focus:border-blue-500 outline-none'
                                                                        }`}
                                                                        dir="ltr"
                                                                        placeholder="Write your answer here..."
                                                                        value={userAns}
                                                                        onChange={(e) => setExamAnswers(prev => ({...prev, [q.id]: e.target.value}))}
                                                                    />
                                                                ) : (
                                                                    <input 
                                                                        type="text" 
                                                                        className={`w-full p-4 rounded-xl border-2 transition-all font-medium text-lg ${
                                                                            theme === 'natural' ? 'bg-[#fdfaf6] border-[#e8e1d9] focus:border-[#7e9680] outline-none text-[#4a443f]' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 focus:border-blue-500 outline-none'
                                                                        }`}
                                                                        dir="ltr"
                                                                        placeholder="Type your answer..."
                                                                        value={userAns}
                                                                        onChange={(e) => setExamAnswers(prev => ({...prev, [q.id]: e.target.value}))}
                                                                    />
                                                                )
                                                            ) : (
                                                                <div className="space-y-4">
                                                                    <div className={`p-4 rounded-xl border ${
                                                                        isCorrectText 
                                                                            ? (theme === 'natural' ? 'bg-[#7e9680]/10 border-[#7e9680] text-[#7e9680]' : 'bg-green-50 border-green-500 text-green-700')
                                                                            : (theme === 'natural' ? 'bg-[#c9846d]/10 border-[#c9846d] text-[#c9846d]' : 'bg-red-50 border-red-500 text-red-700')
                                                                    }`} dir="ltr">
                                                                        <span className="font-bold block mb-1 opacity-70 text-sm">Your Answer:</span>
                                                                        <span className="font-bold text-lg">{userAns || '(أجبت بإجابة فارغة)'}</span>
                                                                    </div>
                                                                    {!isCorrectText && (
                                                                        <div className={`p-4 rounded-xl border ${
                                                                            theme === 'natural' ? 'bg-[#7e9680]/10 border-[#7e9680] text-[#7e9680]' : 'bg-green-50 border-green-500 text-green-700'
                                                                        }`} dir="ltr">
                                                                            <span className="font-bold block mb-1 opacity-70 text-sm">Correct Answer:</span>
                                                                            <span className="font-bold text-lg">{q.answer}</span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    {!isRevealed && (
                                                        <div className="mt-6 flex gap-3 border-t border-current/10 pt-4">
                                                            <button 
                                                                onClick={() => setRevealedExamAnswers(prev => ({...prev, [q.id]: true}))}
                                                                className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors ${
                                                                    theme === 'natural' ? 'text-[#c9846d] border-[#c9846d]/30 hover:bg-[#c9846d]/10 hover:border-[#c9846d]' : 'text-blue-500 border-blue-500/30 hover:bg-blue-50 hover:border-blue-500'
                                                                }`}
                                                            >
                                                                تأكد من إجابتي / إظهار الحل
                                                            </button>
                                                        </div>
                                                    )}

                                                    {isRevealed && q.explanation && (
                                                        <div className={`mt-6 p-4 rounded-xl border flex gap-3 items-start ${
                                                            theme === 'natural' ? 'bg-[#fcf8f2] border-[#f0e6d2]' : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700/50'
                                                        }`}>
                                                            <div className={`shrink-0 mt-1 ${theme === 'natural' ? 'text-[#c9846d]' : 'text-yellow-600 dark:text-yellow-500'}`}>
                                                                <BrainCircuit className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <span className={`block font-bold mb-1 ${theme === 'natural' ? 'text-[#c9846d]' : 'text-yellow-700 dark:text-yellow-500'}`}>الشرح:</span>
                                                                <p className="font-medium text-[15px] leading-relaxed" dir="rtl">{q.explanation}</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}

                            {viewMode === 'exam' && (
                                <div className="pt-8">
                                    <button 
                                        onClick={() => { setViewMode('exam-solved'); setIsExamSubmitted(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                        className={`w-full p-6 bg-blue-600 rounded-2xl font-extrabold text-xl text-white transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-600/20 flex flex-col items-center justify-center gap-2 ${
                                            theme === 'natural' ? '!bg-[#7e9680] !shadow-[#7e9680]/20' : ''
                                        }`}
                                    >
                                        <CheckCircle2 className="w-8 h-8 opacity-80" />
                                        سلم الامتحان واعرف النتيجة الميكانيكية والشرح
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : viewMode === 'mcq' || viewMode === 'mcq-solved' ? (
                        <div className="space-y-8">
                            {filteredMcqs.map((mcq, index) => (
                            <div key={mcq.id} className={`p-6 md:p-8 rounded-3xl border transition-shadow duration-300 ${
                                theme === 'light' ? 'bg-white border-slate-200 shadow-sm' :
                                theme === 'dark' ? 'bg-slate-800/50 border-slate-700' :
                                'bg-white border-[#e8e1d9] shadow-[0_4px_20px_-5px_rgba(0,0,0,0.03)]'
                            }`} dir="ltr">
                                <div className="flex gap-4 mb-6" dir="rtl">
                                <span className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black ${
                                    theme === 'light' ? 'bg-blue-100 text-blue-700' :
                                    theme === 'dark' ? 'bg-slate-800 text-blue-400' :
                                    'text-[#c9846d] border-2 border-[#e8e1d9]'
                                }`}>
                                    {index + 1}
                                </span>
                                <h3 className={`text-xl font-extrabold leading-snug pt-0.5 ${theme === 'natural' ? 'text-[#2d2926]' : ''}`} dir="ltr">
                                    {mcq.question}
                                </h3>
                                </div>
                                
                                <div className="space-y-3">
                                {(['A', 'B', 'C', 'D'] as const).map(opt => {
                                    const isSelected = selectedAnswers[mcq.id] === opt;
                                    const hasAnswered = selectedAnswers[mcq.id] !== undefined || viewMode === 'mcq-solved';
                                    const isCorrectOption = mcq.answer === opt;
                                    
                                    if (!mcq.options[opt]) return null;
                                    
                                    let optStyle = `w-full text-left p-4 rounded-xl border-2 transition-all duration-200 font-medium flex justify-between items-center group `;
                                    
                                    if (!hasAnswered && viewMode === 'mcq') {
                                    optStyle += theme === 'natural' 
                                        ? 'border-[#e8e1d9] hover:border-[#7e9680] text-[#4a443f]'
                                        : theme === 'light'
                                        ? 'border-slate-200 hover:border-blue-500 text-slate-700'
                                        : 'border-slate-700 hover:border-blue-400 text-slate-300';
                                    } else {
                                    if (isCorrectOption) {
                                        optStyle += theme === 'natural'
                                        ? 'border-[#7e9680] bg-[#7e9680]/10 text-[#7e9680]'
                                        : theme === 'light'
                                            ? 'border-green-500 bg-green-50 text-green-700'
                                            : 'border-green-500 bg-green-900/20 text-green-400';
                                    } else if (isSelected && viewMode === 'mcq') {
                                        optStyle += theme === 'natural'
                                        ? 'border-[#c9846d] bg-[#c9846d]/10 text-[#c9846d]'
                                        : theme === 'light'
                                            ? 'border-red-500 bg-red-50 text-red-700'
                                            : 'border-red-500 bg-red-900/20 text-red-400';
                                    } else {
                                        optStyle += theme === 'natural'
                                        ? 'border-[#e8e1d9] opacity-50 text-[#8c8279]'
                                        : theme === 'light'
                                            ? 'border-slate-200 opacity-50 text-slate-400'
                                            : 'border-slate-700 opacity-50 text-slate-500';
                                    }
                                    }

                                    return (
                                    <button
                                        key={opt}
                                        disabled={hasAnswered}
                                        onClick={() => {
                                            if (viewMode === 'mcq') setSelectedAnswers(prev => ({...prev, [mcq.id]: opt}))
                                        }}
                                        className={optStyle}
                                    >
                                        <div dir="ltr">
                                            <span className="inline-block w-8 font-bold opacity-60 text-left">{opt}.</span>
                                            <span className={hasAnswered && (isCorrectOption || isSelected) ? 'font-bold' : ''}>
                                                {mcq.options[opt]}
                                            </span>
                                        </div>
                                        {hasAnswered && isCorrectOption && <CheckCircle2 className="w-5 h-5 opacity-100" />}
                                        {hasAnswered && isSelected && !isCorrectOption && <XCircle className="w-5 h-5 opacity-100" />}
                                    </button>
                                    );
                                })}
                                </div>
                            </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            {/* Definitions */}
                            {filteredDefs.length > 0 && (
                                <section className="mb-16">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                                    {filteredDefs.map((def) => (
                                        <div key={def.id} className={`break-inside-avoid flex flex-col p-6 print:p-0 print:rounded-none h-full transition-shadow duration-300 ${
                                            theme === 'light' ? 'bg-white rounded-3xl border border-slate-200 shadow-sm' : 
                                            theme === 'dark' ? 'bg-slate-800/50 rounded-3xl border border-slate-700' : 
                                            'bg-white rounded-3xl border border-[#e8e1d9] shadow-[0_4px_20px_-5px_rgba(0,0,0,0.03)] focus-within:ring-2 focus-within:ring-[#c9846d]/50'
                                        }`}>
                                            <div className="flex-1 flex flex-col justify-between gap-3 mt-auto">
                                                <div className={`p-4 md:p-6 rounded-2xl ${
                                                    theme === 'natural' ? 'bg-[#fdfaf6] border border-[#e8e1d9]/50' : 'bg-black/5 dark:bg-white/5'
                                                }`}>
                                                    <h3 className={`font-extrabold text-xl md:text-2xl mb-4 tracking-tight flex items-center gap-2 ${theme === 'natural' ? 'text-[#c9846d]' : 'text-blue-500'}`} dir="ltr">
                                                        <span className="opacity-80 text-2xl">{getIconForTitle(def.english)}</span> 
                                                        {def.english}
                                                    </h3>
                                                    {isStudyMode && !revealedItems[`def-${def.id}`] ? (
                                                        <button 
                                                        onClick={() => setRevealedItems(p => ({ ...p, [`def-${def.id}`]: true }))}
                                                        className={`w-full py-8 mt-4 rounded-xl border-2 border-dashed font-bold transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
                                                            theme === 'natural' ? 'border-[#e8e1d9] text-[#7e9680] hover:bg-[#e8e1d9]/30' : 
                                                            theme === 'light' ? 'border-blue-200 text-blue-600 hover:bg-blue-50' : 
                                                            'border-slate-700 text-blue-400 hover:bg-slate-800'
                                                        }`}
                                                        >
                                                        <BrainCircuit className="w-6 h-6 mb-1 opacity-70" />
                                                        <span>إظهار الشرح</span>
                                                        </button>
                                                    ) : (
                                                        renderFormattedArabic(def.arabic)
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    </div>
                                </section>
                            )}

                            {/* Section 2: Lists */}
                            {filteredLists.length > 0 && (
                            <section>
                                <div className="space-y-8 print:space-y-6">
                                {filteredLists.map((list) => (
                                    <div key={list.id} className={`break-inside-avoid p-8 transition-shadow duration-300 print:p-0 print:border-none print:shadow-none ${
                                        theme === 'light' ? 'bg-white rounded-[2rem] border border-slate-200 shadow-sm' : 
                                        theme === 'dark' ? 'bg-slate-800/50 rounded-[2rem] border border-slate-700' : 
                                        'bg-white rounded-[2rem] border border-[#e8e1d9] shadow-[0_4px_20px_-5px_rgba(0,0,0,0.03)]'
                                    }`}>
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className={`text-3xl shrink-0`}>
                                            {getIconForTitle(list.title)}
                                        </div>
                                        <h3 className={`font-extrabold text-2xl ${theme === 'natural' ? 'text-[#2d2926]' : ''}`}>
                                            {list.title}
                                        </h3>
                                    </div>
                                    
                                    <ul className="space-y-3 flex-1 flex flex-col mt-auto">
                                        {isStudyMode && !revealedItems[`list-${list.id}`] ? (
                                        <button 
                                            onClick={() => setRevealedItems(p => ({ ...p, [`list-${list.id}`]: true }))}
                                            className={`w-full py-8 mt-4 rounded-xl border-2 border-dashed font-bold transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
                                            theme === 'natural' ? 'border-[#e8e1d9] text-[#7e9680] hover:bg-[#e8e1d9]/30' : 
                                            theme === 'light' ? 'border-blue-200 text-blue-600 hover:bg-blue-50' : 
                                            'border-slate-700 text-blue-400 hover:bg-slate-800'
                                            }`}
                                        >
                                            <BrainCircuit className="w-6 h-6 mb-1 opacity-70" />
                                            <span>إظهار المحتوى</span>
                                        </button>
                                        ) : (
                                        list.items.map((item, idx) => (
                                            <li key={idx} className={`flex justify-between items-center gap-4 ${theme === 'natural' ? 'bg-[#fdfaf6] p-3 md:p-4 rounded-xl border border-[#e8e1d9]/50 shadow-sm' : 'bg-black/5 dark:bg-white/5 p-3 md:p-4 rounded-xl'} print:border print:border-slate-200 print:shadow-none`}>
                                                <div className="flex-1">
                                                    <span className={`font-bold text-[16px] md:text-[17px] text-right block leading-snug`} dir="rtl">
                                                        {item.arabic}
                                                    </span>
                                                </div>
                                                <div className="w-px h-6 md:h-8 bg-current opacity-10 shrink-0"></div>
                                                <div className="flex-1 flex justify-end" dir="ltr">
                                                    <span className={`font-mono text-left text-[16px] md:text-[17px] font-bold block ${
                                                        theme === 'natural' ? 'text-[#7e9680]' : 'text-blue-500 dark:text-blue-400'
                                                    }`} dir="ltr">
                                                        {item.english}
                                                    </span>
                                                </div>
                                            </li>
                                        ))
                                        )}
                                    </ul>
                                    </div>
                                ))}
                                </div>
                            </section>
                            )}
                        </>
                    )}
                </div>
            </main>
        </div>

        {/* Floating Action Button for Study Mode */}
        {viewMode === 'study' && !isSidebarOpen && window.innerWidth < 1024 && (
            <button
                onClick={() => setIsStudyMode(!isStudyMode)}
                className={`fixed bottom-6 left-6 p-4 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 z-40 print:hidden ${
                    isStudyMode 
                        ? (theme === 'natural' ? 'bg-[#c9846d] text-white' : 'bg-blue-600 text-white')
                        : (theme === 'natural' ? 'bg-white text-[#4a443f] border border-[#e8e1d9]' : 'bg-slate-800 text-white border border-slate-700')
                }`}
            >
                <BrainCircuit className="w-6 h-6" />
            </button>
        )}
        {viewMode === 'study' && !isSidebarOpen && window.innerWidth >= 1024 && (
            <button
                onClick={() => setIsStudyMode(!isStudyMode)}
                className={`fixed bottom-8 left-8 py-3 px-6 rounded-2xl shadow-lg transition-all hover:scale-105 active:scale-95 z-40 print:hidden flex items-center gap-3 font-bold border ${
                    isStudyMode 
                        ? (theme === 'natural' ? 'bg-[#7e9680] text-white border-[#7e9680]' : 'bg-blue-600 text-white border-blue-600')
                        : (theme === 'natural' ? 'bg-white text-[#4a443f] border-[#e8e1d9]' : 'bg-slate-800 text-white border-slate-700')
                }`}
            >
                <BrainCircuit className={`w-5 h-5 ${isStudyMode ? 'animate-pulse' : ''}`} />
                {isStudyMode ? 'وضع المذاكرة: مفعل' : 'تفعيل وضع المذاكرة'}
            </button>
        )}
    </div>
  );
}
