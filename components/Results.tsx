import React from 'react';
import { TrendingUp, BookOpen, RotateCcw, MessageCircle } from 'lucide-react';

interface ResultsProps {
    score: number;
    onReset: () => void;
}

const getResultInterpretation = (score: number) => {
    if (score >= 40) {
        return { title: '40-50 SÍ: Excelente base para longevidad saludable', color: 'text-green-600' };
    }
    if (score >= 30) {
        return { title: '30-39 SÍ: Buen fundamento, algunas áreas de mejora', color: 'text-sky-600' };
    }
    if (score >= 20) {
        return { title: '20-29 SÍ: Base moderada, necesario enfoque en cambios graduales', color: 'text-yellow-600' };
    }
    if (score >= 10) {
        return { title: '10-19 SÍ: Oportunidad significativa de mejora', color: 'text-orange-600' };
    }
    return { title: '0-9 SÍ: Cambios fundamentales necesarios para salud a largo plazo', color: 'text-red-600' };
};

export const Results: React.FC<ResultsProps> = ({ score, onReset }) => {
    const interpretation = getResultInterpretation(score);
    const showPriorities = score < 30;

    const whatsappMessage = `Hola, acabo de completar el Cuestionario de Longevidad y Microbioma y mi puntuación fue de ${score}/50. Quería compartir mis resultados.`;
    const whatsappUrl = `https://wa.me/17865644249?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-slate-200 animate-fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-slate-800">Tus Resultados</h2>
            
            <div className="text-center bg-slate-50 rounded-lg p-6 mb-8">
                <p className="text-lg text-slate-600">Has respondido SÍ a:</p>
                <p className="text-6xl font-extrabold text-sky-600 my-2">{score}<span className="text-3xl text-slate-500">/50</span></p>
                <div className={`mt-2 text-lg font-semibold ${interpretation.color}`}>{interpretation.title}</div>
            </div>

            <div className="space-y-6">
                {showPriorities && (
                    <div className="flex items-start gap-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                        <TrendingUp className="h-8 w-8 text-yellow-500 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-lg text-slate-700">Prioridades Según Puntuación Baja</h3>
                            <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1">
                                <li><strong>Secciones A-B (Alimentación):</strong> Base fundamental para microbioma.</li>
                                <li><strong>Sección C (Evitar daños):</strong> Eliminar factores destructivos primero.</li>
                                <li><strong>Sección D (Estilo de vida):</strong> Soporte esencial para salud integral.</li>
                                <li><strong>Secciones E-F (Optimización):</strong> Refinamiento una vez establecidas las bases.</li>
                            </ul>
                        </div>
                    </div>
                )}
                <div className="flex items-start gap-4 p-4 bg-sky-50 border-l-4 border-sky-400 rounded-r-lg">
                    <BookOpen className="h-8 w-8 text-sky-500 flex-shrink-0 mt-1" />
                    <div>
                        <h3 className="font-bold text-lg text-slate-700">Notas Importantes</h3>
                        <ul className="list-disc list-inside text-slate-600 mt-2 space-y-1">
                            <li><strong>Gradualidad:</strong> Los cambios pequeños y sostenibles son más efectivos que transformaciones drásticas.</li>
                            <li><strong>Individualidad:</strong> Tu cuerpo es único; ajusta según tus respuestas específicas.</li>
                            <li><strong>Consistencia:</strong> Mejor poco pero constante que perfecto pero esporádico.</li>
                            <li><strong>Paciencia:</strong> Los cambios en microbioma comienzan en 24 horas pero se consolidan en meses.</li>
                            <li><strong>Profesional:</strong> Consulta a un médico antes de cambios significativos, especialmente si tomas medicamentos.</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                    onClick={onReset}
                    className="inline-flex items-center justify-center gap-2 bg-slate-600 text-white font-bold py-3 px-8 rounded-full hover:bg-slate-700 transition-colors duration-300 text-lg shadow-lg transform hover:scale-105"
                    aria-label="Realizar el cuestionario de nuevo"
                >
                    <RotateCcw className="h-5 w-5" />
                    Realizar de nuevo
                </button>
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-3 px-8 rounded-full hover:bg-green-700 transition-colors duration-300 text-lg shadow-lg transform hover:scale-105"
                    aria-label="Contactar por WhatsApp"
                >
                    <MessageCircle className="h-5 w-5" />
                    Contactar por WhatsApp
                </a>
            </div>
        </div>
    );
};