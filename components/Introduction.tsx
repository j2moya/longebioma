import React from 'react';

export const Introduction: React.FC = () => {
    return (
        <div className="bg-sky-50 border-l-4 border-sky-500 text-sky-800 p-6 rounded-r-lg my-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Instrucciones</h2>
            <div className="space-y-3 text-slate-700">
                <p>Responde <strong>SÍ</strong> o <strong>NO</strong> a cada pregunta. Las respuestas <strong>SÍ</strong> indican hábitos favorables para la longevidad y salud intestinal según la investigación del Dr. William Lee.</p>
                <p>Este cuestionario es una herramienta educativa para reflexionar sobre tus hábitos. No reemplaza el consejo médico profesional.</p>
            </div>
        </div>
    );
};
