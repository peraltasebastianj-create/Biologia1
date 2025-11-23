// --- DATOS DEL EXAMEN ---
const PASSING_SCORE_PERCENTAGE = 70;
const TIME_LIMIT_MINUTES = 30;

// Array de preguntas basado estrictamente en las fuentes a
const questions = [
    {
        id: 1,
        type: 'multiple-choice',
        question: 'Una condición necesaria para que un ecosistema se mantenga en estado de equilibrio es:',
        options: [
            'Que el número de individuos en las poblaciones sea extremadamente variable.',
            'Que existan factores externos que alteren el ecosistema, como la contaminación.',
            'Que los factores ambientales permanezcan estables (ej. evitar cambios abruptos en el clima).',
            'Que sufra alteraciones causadas por incendios espontáneos.'
        ],
        answer: 'Que los factores ambientales permanezcan estables (ej. evitar cambios abruptos en el clima).',
        explanation: 'Para que un ecosistema esté en equilibrio, se requiere al menos tres condiciones, incluyendo que los factores ambientales permanezcan estables. La existencia de factores externos que alteren el ecosistema, como la contaminación, es una condición que debe evitarse para mantener el equilibrio.'
    },
    {
        id: 2,
        type: 'true-false',
        question: 'Verdadero o Falso: Una gota de agua retenida o el agua retenida en los pétalos de una flor no puede ser considerada un ecosistema.',
        options: ['Verdadero', 'Falso'],
        answer: 'Falso',
        explanation: 'Las fuentes indican que el agua retenida en los pétalos de una flor o una gota de agua sí puede ser considerada un ecosistema.'
    },
    {
        id: 3,
        type: 'multiple-choice',
        question: '¿Qué tipo de relación interespecífica se describe como (+, 0), donde un individuo se aprovecha del alimento sobrante o secreciones del hospedador sin causarle ningún efecto?',
        options: [
            'Parasitismo',
            'Mutualismo',
            'Depredación',
            'Comensalismo'
        ],
        answer: 'Comensalismo',
        explanation: 'El Comensalismo se denota como (+, 0). En esta relación, el comensal se aprovecha del alimento sobrante o secreciones del hospedador sin causarle ningún efecto (0).'
    },
    {
        id: 4,
        type: 'multiple-choice',
        question: 'Según las fuentes, ¿cuál de las siguientes opciones describe una característica de los Productores (Nivel Trófico 1)?',
        options: [
            'Son organismos heterótrofos que se alimentan de materia orgánica en descomposición.',
            'Se hallan siempre en el extremo izquierdo de la cadena alimentaria.',
            'Son exclusivamente carnívoros u omnívoros.',
            'Utilizan la totalidad de la energía obtenida, sin pérdida en forma de calor.'
        ],
        answer: 'Se hallan siempre en el extremo izquierdo de la cadena alimentaria.',
        explanation: 'Los productores (organismos autótrofos, como las plantas) se hallan siempre en el extremo izquierdo de la cadena alimentaria, constituyendo el nivel inferior y de mayor tamaño en las pirámides de energía.'
    },
    {
        id: 5,
        type: 'multiple-choice',
        question: 'En el contexto de la reproducción, ¿cuál es el término para la fusión de dos células llamadas gametos?',
        options: [
            'Desarrollo embrionario.',
            'Desarrollo directo.',
            'Fecundación.',
            'Crecimiento.'
        ],
        answer: 'Fecundación.',
        explanation: 'La reproducción sexual se produce mediante la fecundación, que es la fusión de dos células llamadas gametos. El resultado de este proceso es un cigoto.'
    },
    {
        id: 6,
        type: 'multiple-choice',
        question: 'Observando la Red Trófica del Desierto (Cactos, Ratones, Escorpiones, Cascabeles) en las fuentes, ¿quiénes son los Consumidores Secundarios (C2)?',
        options: [
            'Los Cactos (Productores).',
            'Los Cascabeles (Consumidores Terciarios).',
            'Los Ratones Silvestres (Consumidores Primarios).',
            'Los Escorpiones (Consumidores Secundarios).'
        ],
        answer: 'Los Escorpiones (Consumidores Secundarios).',
        explanation: 'De acuerdo con la Pirámide del Desierto, los Escorpiones se ubican en el nivel de Consumidores Secundarios, mientras que los Ratones son C1 y los Cascabeles son C3.'
    },
    {
        id: 7,
        type: 'multiple-choice-figure', 
        question: 'Observa la Red Trófica (Zorros, Búhos, Conejos, Ratones, Zanahorias, Hierbas, Cereales) provista en el examen. ¿Cuál de las siguientes es una cadena trófica válida, indicando que la flecha significa "es comido por"?',
        options: [
            'Zorros → Conejos → Zanahorias',
            'Cereales → Ratones → Búhos',
            'Aves → Saltamontes → Hierbas',
            'Zanahorias → Zorros'
        ],
        answer: 'Cereales → Ratones → Búhos',
        // ¡Ruta corregida aquí! Se usa solo el nombre del archivo
        image: 'CadenaAlimentaria.png', 
        explanation: 'Una cadena trófica válida debe seguir la dirección de la energía (Productor → Consumidor 1 → Consumidor 2, etc.). En la red trófica, los Cereales (P) son comidos por los Ratones (C1), y los Ratones (C1) son comidos por los Búhos (C2).'
    }
];

let timerInterval;
let timeLeft = TIME_LIMIT_MINUTES * 60; // 30 minutos en segundos
let isPaused = false;
let startTime;

// --- FUNCIÓN PARA GENERAR EL EXAMEN EN EL HTML ---
function renderQuiz() {
    const quizForm = document.getElementById('quiz-form');
    quizForm.innerHTML = ''; // Limpiar contenido anterior

    questions.forEach((q, index) => {
        const block = document.createElement('div');
        block.classList.add('question-block');

        // Título de la pregunta
        const title = document.createElement('h3');
        title.textContent = `Pregunta ${index + 1}: ${q.question}`;
        block.appendChild(title);

        // Si la pregunta requiere una imagen específica
        if (q.image) {
            const imgContainer = document.createElement('div');
            imgContainer.classList.add('image-container');
            // La ruta ya es relativa
            imgContainer.innerHTML = `<p>Referencia a figura (Red Trófica):</p><img src="${q.image}" alt="Red Trófica de Ecosistema">`;
            block.appendChild(imgContainer);
        }

        // Generar opciones (Multiple Choice o True/False)
        q.options.forEach(option => {
            const label = document.createElement('label');
            const input = document.createElement('input');

            // Determinar el tipo de input (radio para MC/T/F)
            input.type = 'radio';
            input.name = `q${q.id}`;
            input.value = option;

            label.appendChild(input);
            label.appendChild(document.createTextNode(option));
            block.appendChild(label);
        });

        quizForm.appendChild(block);
    });

    startTimer();
}

// --- GESTIÓN DEL TIEMPO ---

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    isPaused = false;

    timerInterval = setInterval(() => {
        if (!isPaused) {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                checkAnswers(true); // Finaliza automáticamente
            }
        }
    }, 1000);
}

function pauseTimer() {
    isPaused = !isPaused;
    const pauseButton = document.querySelector('.controls button');
    pauseButton.textContent = isPaused ? 'Reanudar' : 'Pausar';
    if (isPaused) {
        clearInterval(timerInterval);
    } else {
        startTimer();
    }
}

function resetTimer() {
    if (confirm("¿Estás seguro de que deseas reiniciar el tiempo? Se perderá el avance de las respuestas.")) {
        clearInterval(timerInterval);
        timeLeft = TIME_LIMIT_MINUTES * 60;
        isPaused = false;
        updateTimerDisplay();
        document.querySelector('.controls button').textContent = 'Pausar';
        // Opcional: limpiar respuestas (aunque no se pide, es buena práctica)
        document.getElementById('quiz-form').reset();
        startTimer();
    }
}

// --- CÁLCULO DE PUNTAJE Y RESULTADO ---

function checkAnswers(timeExpired = false) {
    clearInterval(timerInterval);
    const form = document.getElementById('quiz-form');
    let correctCount = 0;
    const totalQuestions = questions.length;
    let feedbackHTML = '';

    questions.forEach(q => {
        const selectedInput = form.querySelector(`input[name="q${q.id}"]:checked`);
        const isCorrect = selectedInput && selectedInput.value === q.answer;

        if (isCorrect) {
            correctCount++;
        } else if (selectedInput) {
            feedbackHTML += `<p class="feedback-incorrect"><strong>P${q.id} Incorrecta:</strong> La respuesta correcta era "${q.answer}".<br><em>Explicación: ${q.explanation}</em></p>`;
        } else {
             feedbackHTML += `<p class="feedback-incorrect"><strong>P${q.id} Sin Respuesta:</strong> La respuesta correcta era "${q.answer}".<br><em>Explicación: ${q.explanation}</em></p>`;
        }
    });

    const score = (correctCount / totalQuestions) * 100;
    displayResult(score, correctCount, totalQuestions, feedbackHTML, timeExpired);
}

function displayResult(score, correctCount, totalQuestions, feedbackHTML, timeExpired) {
    const modal = document.getElementById('result-modal');
    const title = document.getElementById('modal-title');
    const scoreP = document.getElementById('modal-score');
    const statusP = document.getElementById('modal-status');
    const feedbackP = document.getElementById('modal-feedback');

    const passed = score >= PASSING_SCORE_PERCENTAGE;

    title.textContent = timeExpired ? '¡Tiempo Agotado!' : (passed ? '¡Aprobado!' : '¡Desaprobado!');
    title.className = passed ? 'passed' : 'failed';

    scoreP.textContent = `Obtuvo ${correctCount} de ${totalQuestions} respuestas correctas.`;
    statusP.textContent = `Puntaje: ${score.toFixed(2)}% (Se requiere ${PASSING_SCORE_PERCENTAGE}%)`;

    // Mostrar feedback solo si falló o si el tiempo expiró
    if (!passed || timeExpired) {
        feedbackP.innerHTML = '<h3>Retroalimentación de Respuestas Erróneas:</h3>' + feedbackHTML;
    } else {
        feedbackP.innerHTML = '¡Excelente trabajo! No se requiere retroalimentación.';
    }

    modal.style.display = 'block';

    // Cerrar el modal al hacer clic en la X
    document.querySelector('.close-button').onclick = function() {
        modal.style.display = 'none';
    }
    // Cerrar el modal al hacer clic fuera
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
}

// Inicializar el examen cuando la página carga
window.onload = function() {
    renderQuiz();
};