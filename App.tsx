import React, { useState, useCallback, useMemo } from 'react';
import { LONGEVITY_DATA } from './constants';
import { Header } from './components/Header';
import { Introduction } from './components/Introduction';
import { QuestionCard } from './components/NailSignCard';
import { Results } from './components/Results';
import { QuestionCategory } from './types';
import { ChevronUp, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
    const allQuestions = useMemo(() => LONGEVITY_DATA.flatMap(category => category.questions), []);
    
    const getInitialSelections = (): Record<string, 'yes' | 'no' | null> => {
        const initialState: Record<string, 'yes' | 'no' | null> = {};
        allQuestions.forEach(q => {
            initialState[q.id] = null;
        });
        return initialState;
    };

    const [selections, setSelections] = useState<Record<string, 'yes' | 'no' | null>>(getInitialSelections());
    const [showResults, setShowResults] = useState<boolean>(false);
    const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() => {
        const initialState: Record<string, boolean> = {};
        LONGEVITY_DATA.forEach((category, index) => {
            initialState[category.id] = index === 0; // Expand the first category by default
        });
        return initialState;
    });

    const handleAnswer = useCallback((id: string, answer: 'yes' | 'no') => {
        setSelections(prev => ({
            ...prev,
            [id]: answer
        }));
    }, []);
    
    const handleToggleCategory = useCallback((id: string) => {
        setExpandedCategories(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    }, []);

    const handleReset = useCallback(() => {
        setShowResults(false);
        setSelections(getInitialSelections());
         // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, [allQuestions]);

    const score = useMemo(() => Object.values(selections).filter(a => a === 'yes').length, [selections]);

    return (
        <div className="min-h-screen bg-slate-100 font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8 max-w-5xl">
                <Introduction />

                <div className="space-y-6 my-8">
                    {LONGEVITY_DATA.map((category: QuestionCategory) => (
                        <div key={category.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300">
                            <button
                                className="w-full p-4 md:p-6 text-left flex justify-between items-center bg-slate-50 hover:bg-slate-100 focus:outline-none"
                                onClick={() => handleToggleCategory(category.id)}
                                aria-expanded={expandedCategories[category.id]}
                            >
                                <h2 className="text-xl md:text-2xl font-bold text-slate-700">{category.title}</h2>
                                {expandedCategories[category.id] ? <ChevronUp className="h-6 w-6 text-slate-600" /> : <ChevronDown className="h-6 w-6 text-slate-600" />}
                            </button>
                            {expandedCategories[category.id] && (
                                <div className="p-4 md:p-6 space-y-4 border-t border-slate-200">
                                    {category.questions.map(question => (
                                        <QuestionCard
                                            key={question.id}
                                            question={question}
                                            answer={selections[question.id]}
                                            onAnswer={handleAnswer}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="text-center my-10">
                    <button
                        onClick={() => setShowResults(true)}
                        className="bg-sky-600 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-700 transition-colors duration-300 text-lg shadow-lg transform hover:scale-105"
                    >
                        Ver Resultados ({score} SÍ)
                    </button>
                </div>

                {showResults && <Results score={score} onReset={handleReset} />}
                
                <footer className="text-center mt-12 text-slate-500 text-sm">
                    <p>Esta aplicación es una guía informativa y no reemplaza el consejo médico profesional.</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
