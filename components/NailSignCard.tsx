import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
    question: Question;
    answer: 'yes' | 'no' | null;
    onAnswer: (id: string, answer: 'yes' | 'no') => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, answer, onAnswer }) => {
    const { id, text } = question;
    const questionNumber = parseInt(id.replace('q', ''));

    return (
        <div className={`border rounded-lg p-4 transition-all duration-300 ${answer ? 'border-sky-500 bg-sky-50/50 shadow-md' : 'border-slate-200 bg-white'}`}>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-1">
                    <p className="text-md text-slate-800"><span className="font-bold">{questionNumber}.</span> {text}</p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center flex-shrink-0 pt-2 sm:pt-0">
                    <button
                        onClick={() => onAnswer(id, 'yes')}
                        aria-pressed={answer === 'yes'}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 text-sm ${
                            answer === 'yes'
                                ? 'bg-sky-600 text-white shadow-md'
                                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                    >
                        Sí
                    </button>
                    <button
                        onClick={() => onAnswer(id, 'no')}
                         aria-pressed={answer === 'no'}
                        className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 text-sm ${
                            answer === 'no'
                                ? 'bg-rose-500 text-white shadow-md'
                                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                        }`}
                    >
                        No
                    </button>
                </div>
            </div>
        </div>
    );
};
