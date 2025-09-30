import { QuestionCategory } from './types';

export const LONGEVITY_DATA: QuestionCategory[] = [
    {
        id: 'seccion-a',
        title: 'SECCIÓN A: ALIMENTACIÓN',
        questions: [
            { id: 'q1', text: '¿Comes alimentos frescos y sin procesar al menos 5 veces al día?' },
            { id: 'q2', text: '¿Cocinas tus propias comidas más de 4 días a la semana?' },
            { id: 'q3', text: '¿Evitas alimentos con ingredientes que no puedes pronunciar?' },
            { id: 'q4', text: '¿Lees las etiquetas de los alimentos empaquetados antes de comprarlos?' },
            { id: 'q5', text: '¿Comes más alimentos del perímetro del supermercado que de los pasillos centrales?' },
            { id: 'q6', text: '¿Consumes granada o arándanos al menos 2 veces por semana?' },
            { id: 'q7', text: '¿Comes ajo y cebolla regularmente (3+ veces por semana)?' },
            { id: 'q8', text: '¿Incluyes una pera u otra fruta rica en fibra diariamente?' },
            { id: 'q9', text: '¿Consumes arroz o papas enfriadas del día anterior al menos 1 vez por semana?' },
            { id: 'q10', text: '¿Comes plátanos verdes o avena regularmente?' },
            { id: 'q11', text: '¿Consumes yogurt natural sin azúcar añadida regularmente?' },
            { id: 'q12', text: '¿Incluyes algún alimento fermentado (kéfir, chucrut, kimchi) en tu dieta semanal?' },
            { id: 'q13', text: '¿Evitas yogures con saborizantes artificiales y mucha azúcar?' },
        ]
    },
    {
        id: 'seccion-b',
        title: 'SECCIÓN B: HÁBITOS ALIMENTARIOS',
        questions: [
            { id: 'q14', text: '¿Te detienes de comer cuando te sientes satisfecho, no lleno?' },
            { id: 'q15', text: '¿Comes lentamente y masticas bien la comida?' },
            { id: 'q16', text: '¿Puedes dejar comida en el plato sin sentir culpa?' },
            { id: 'q17', text: '¿Evitas comer directamente del paquete o recipiente?' },
            { id: 'q18', text: '¿Te saltas al menos una comida 2-3 veces por semana?' },
            { id: 'q19', text: '¿Puedes estar 12+ horas sin comer cómodamente?' },
            { id: 'q20', text: '¿Evitas comer tarde en la noche (3+ horas antes de dormir)?' },
        ]
    },
    {
        id: 'seccion-c',
        title: 'SECCIÓN C: FACTORES QUE DAÑAN EL MICROBIOMA',
        questions: [
            { id: 'q21', text: '¿Evitas fumar cigarrillos o vapear?' },
            { id: 'q22', text: '¿Limitas el alcohol a ocasiones especiales (menos de 3 veces por semana)?' },
            { id: 'q23', text: '¿Evitas los antibióticos innecesarios?' },
            { id: 'q24', text: '¿Limitas el uso de antiinflamatorios (ibuprofeno, etc.) solo cuando es necesario?' },
            { id: 'q25', text: '¿Evitas alimentos con conservantes artificiales?' },
            { id: 'q26', text: '¿Eliges productos orgánicos cuando es posible?' },
            { id: 'q27', text: '¿Evitas edulcorantes artificiales (aspartame, sucralosa)?' },
        ]
    },
    {
        id: 'seccion-d',
        title: 'SECCIÓN D: ESTILO DE VIDA',
        questions: [
            { id: 'q28', text: '¿Caminas al menos 20 minutos después de cenar regularmente?' },
            { id: 'q29', text: '¿Realizas ejercicio moderado al menos 3 veces por semana?' },
            { id: 'q30', text: '¿Evitas estar sentado por más de 2 horas seguidas?' },
            { id: 'q31', text: '¿Duermes 7-8 horas de sueño de calidad regularmente?' },
            { id: 'q32', text: '¿Te despiertas sintiéndote descansado la mayoría de los días?' },
            { id: 'q33', text: '¿Tienes una rutina de sueño consistente?' },
            { id: 'q34', text: '¿Evitas pantallas al menos 1 hora antes de dormir?' },
            { id: 'q35', text: '¿Tienes estrategias efectivas para manejar el estrés?' },
            { id: 'q36', text: '¿Mantienes relaciones sociales satisfactorias?' },
            { id: 'q37', text: '¿Tienes un propósito claro en tu vida?' },
        ]
    },
    {
        id: 'seccion-e',
        title: 'SECCIÓN E: SUPLEMENTOS Y CUIDADO ESPECÍFICO',
        questions: [
            { id: 'q38', text: '¿Tomas vitamina D regularmente?' },
            { id: 'q39', text: '¿Incluyes omega-3 en tu rutina (alimentos o suplementos)?' },
            { id: 'q40', text: '¿Tomas probióticos específicos basados en investigación?' },
            { id: 'q41', text: '¿Te cepillas los dientes al menos 2 veces al día?' },
            { id: 'q42', text: '¿Usas hilo dental o irrigador bucal regularmente?' },
            { id: 'q43', text: '¿Visitas al dentista para limpiezas preventivas?' },
            { id: 'q44', text: '¿Evitas el mal aliento crónico?' },
        ]
    },
    {
        id: 'seccion-f',
        title: 'SECCIÓN F: CONOCIMIENTO Y CONCIENCIA',
        questions: [
            { id: 'q45', text: '¿Prestas atención a cómo diferentes alimentos te hacen sentir?' },
            { id: 'q46', text: '¿Notas cambios en tu digestión, energía y estado de ánimo según tu dieta?' },
            { id: 'q47', text: '¿Ajustas tu alimentación basándote en cómo responde tu cuerpo?' },
            { id: 'q48', text: '¿Planificas tus comidas con anticipación?' },
            { id: 'q49', text: '¿Tienes objetivos específicos de salud a largo plazo?' },
            { id: 'q50', text: '¿Estás dispuesto a hacer cambios graduales pero consistentes?' },
        ]
    }
];
