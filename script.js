/**
 * Juego de Crucigrama Estadístico
 * Conceptos de Estadística Descriptiva e Inferencial
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Datos de Conceptos y Definiciones (Extraídos del PDF)
    // -------------------------------------------------------------------------
    const WORDS_DATA = [
        {
            id: 1,
            answer: "DESCRIPTIVA",
            displayTitle: "Estadística descriptiva",
            clue: "Rama encargada de recolectar, organizar, resumir y presentar datos mediante tablas, gráficos y medidas de resumen, sin emitir conclusiones más allá de lo observado."
        },
        {
            id: 2,
            answer: "INFERENCIAL",
            displayTitle: "Estadística inferencial",
            clue: "Rama que utiliza la teoría de la probabilidad para extraer conclusiones, estimar parámetros o probar hipótesis sobre una población, basándose en una muestra."
        },
        {
            id: 3,
            answer: "PERCENTILES",
            displayTitle: "Percentiles",
            clue: "Son noventa y nueve valores que dividen los datos en cien partes iguales (1% cada uno); muy comunes en pruebas estandarizadas para comparar resultados."
        },
        {
            id: 4,
            answer: "CUARTILES",
            displayTitle: "Cuartiles",
            clue: "Son tres valores que dividen los datos ordenados en cuatro partes iguales de 25% cada una; son la base para construir diagramas de caja (boxplots)."
        },
        {
            id: 5,
            answer: "DATOSAGRUPADOS",
            displayTitle: "Datos agrupados",
            clue: "Datos cuantitativos organizados en intervalos (llamados clases) dentro de una tabla de frecuencias, facilitando su análisis cuando existe un gran volumen de información."
        },
        {
            id: 6,
            answer: "VARIANZA",
            displayTitle: "Varianza para datos agrupados",
            clue: "Medida de dispersión que calcula el promedio de los cuadrados de las desviaciones de las marcas de clase respecto a la media, ponderadas por sus frecuencias."
        },
        {
            id: 7,
            answer: "ESTANDAR",
            displayTitle: "Desviación estándar para datos agrupados",
            clue: "Es la raíz cuadrada de la varianza agrupada; indica qué tan dispersos están los datos respecto a su media, en las unidades originales de la variable."
        },
        {
            id: 8,
            answer: "DESVIACION",
            displayTitle: "Desviación media para datos agrupados",
            clue: "Promedio de los valores absolutos de las diferencias entre las marcas de clase y la media, multiplicados por sus respectivas frecuencias."
        },
        {
            id: 9,
            answer: "POSICION",
            displayTitle: "Medidas de posición",
            clue: "Valores que dividen un conjunto de datos ordenados en partes iguales, permitiendo ubicar la posición de un dato específico dentro de la distribución."
        },
        {
            id: 10,
            answer: "DECILES",
            displayTitle: "Deciles",
            clue: "Son nueve valores que separan los datos ordenados en diez partes iguales (10% cada uno), frecuentemente usados en estudios socioeconómicos."
        },
        {
            id: 11,
            answer: "MEDIANA",
            displayTitle: "Mediana para datos agrupados",
            clue: "Valor central que divide los datos en intervalos en dos partes iguales; se localiza la clase mediana y se estima el valor exacto mediante interpolación."
        },
        {
            id: 12,
            answer: "MEDIA",
            displayTitle: "Media para datos agrupados",
            clue: "Promedio aritmético que se estima multiplicando el punto medio (marca de clase) de cada intervalo por su frecuencia, sumando y dividiendo entre el total de datos."
        },
        {
            id: 13,
            answer: "MODA",
            displayTitle: "Moda para datos agrupados",
            clue: "Corresponde a la clase con mayor frecuencia (clase modal). Para hallar un valor puntual, se aplica una fórmula que considera las frecuencias de los intervalos adyacentes."
        },
        {
            id: 14,
            answer: "PICTOGRAMA",
            displayTitle: "Pictograma",
            clue: "Gráfico estadístico que utiliza figuras o íconos para representar la frecuencia de los datos, donde cada imagen equivale a una cantidad específica de unidades."
        },
        {
            id: 15,
            answer: "OJIVA",
            displayTitle: "Ojiva",
            clue: "Gráfico de líneas que representa las frecuencias acumuladas de un conjunto de datos, útil para estimar qué proporción de valores se encuentra por debajo o encima de un límite."
        }
    ];

    // -------------------------------------------------------------------------
    // 2. Mapa de Coordenadas de los 15 Conceptos (100% Interconectados sin Errores)
    // -------------------------------------------------------------------------
    const PRESET_PLACEMENTS = [
        { id: 5, row: 13, col: 4, direction: "across" },
        { id: 3, row: 3, col: 8, direction: "down" },
        { id: 1, row: 6, col: 5, direction: "across" },
        { id: 2, row: 10, col: 0, direction: "across" },
        { id: 8, row: 1, col: 15, direction: "down" },
        { id: 14, row: 8, col: 14, direction: "across" },
        { id: 4, row: 6, col: 21, direction: "down" },
        { id: 7, row: 3, col: 14, direction: "across" },
        { id: 9, row: 5, col: 0, direction: "down" },
        { id: 6, row: 4, col: 23, direction: "down" },
        { id: 11, row: 5, col: 6, direction: "down" },
        { id: 10, row: 5, col: 3, direction: "down" },
        { id: 15, row: 8, col: 18, direction: "down" },
        { id: 12, row: 1, col: 19, direction: "down" },
        { id: 13, row: 0, col: 17, direction: "down" }
    ];

    // Variables de Estado
    let gridMatrix = [];
    let placedWords = [];
    let activeCell = { row: null, col: null };
    let activeDirection = 'across'; // 'across' or 'down'
    let activeWordObj = null;

    let timerInterval = null;
    let secondsElapsed = 0;
    let score = 0;
    let hintsUsed = 0;
    let soundEnabled = true;

    // Audio Context (Sintetizador)
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
    }

    function playSound(type) {
        if (!soundEnabled) return;
        initAudio();
        if (!audioCtx) return;

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'type') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === 'correct') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.setValueAtTime(659.25, now + 0.08);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        } else if (type === 'wrong') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.setValueAtTime(140, now + 0.08);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        } else if (type === 'victory') {
            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, idx) => {
                const subOsc = audioCtx.createOscillator();
                const subGain = audioCtx.createGain();
                subOsc.type = 'triangle';
                subOsc.frequency.setValueAtTime(freq, now + idx * 0.12);
                subGain.gain.setValueAtTime(0.12, now + idx * 0.12);
                subGain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.3);
                subOsc.connect(subGain);
                subGain.connect(audioCtx.destination);
                subOsc.start(now + idx * 0.12);
                subOsc.stop(now + idx * 0.12 + 0.3);
            });
        }
    }

    // -------------------------------------------------------------------------
    // 3. Inicialización del Modelo del Juego
    // -------------------------------------------------------------------------
    function buildLayout() {
        const PAD = 1;
        placedWords = PRESET_PLACEMENTS.map(p => {
            const wordData = WORDS_DATA.find(w => w.id === p.id);
            return {
                ...wordData,
                row: p.row + PAD,
                col: p.col + PAD,
                direction: p.direction,
                length: wordData.answer.length
            };
        }).sort((a, b) => a.id - b.id);

        // Calcular dimensiones finales con margen de seguridad
        let maxRow = 0;
        let maxCol = 0;

        placedWords.forEach(w => {
            const endR = w.row + (w.direction === 'down' ? w.length - 1 : 0);
            const endC = w.col + (w.direction === 'across' ? w.length - 1 : 0);
            if (endR > maxRow) maxRow = endR;
            if (endC > maxCol) maxCol = endC;
        });

        const rows = maxRow + 1 + PAD;
        const cols = maxCol + 1 + PAD;

        // Crear matriz limpia
        gridMatrix = Array.from({ length: rows }, () => 
            Array.from({ length: cols }, () => null)
        );

        // Llenar celdas en la matriz
        placedWords.forEach(w => {
            const dr = w.direction === 'down' ? 1 : 0;
            const dc = w.direction === 'across' ? 1 : 0;

            for (let i = 0; i < w.length; i++) {
                const r = w.row + dr * i;
                const c = w.col + dc * i;
                const letter = w.answer[i];

                if (!gridMatrix[r][c]) {
                    gridMatrix[r][c] = {
                        row: r,
                        col: c,
                        solution: letter,
                        userValue: '',
                        number: null,
                        words: []
                    };
                }

                if (i === 0 && !gridMatrix[r][c].number) {
                    gridMatrix[r][c].number = w.id;
                }

                gridMatrix[r][c].words.push({
                    wordId: w.id,
                    direction: w.direction,
                    indexInWord: i
                });
            }
        });
    }

    // Renderizado HTML del tablero
    function renderGrid() {
        const gridContainer = document.getElementById('crossword-grid');
        gridContainer.innerHTML = '';

        const rows = gridMatrix.length;
        const cols = gridMatrix[0].length;

        gridContainer.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
        gridContainer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cellData = gridMatrix[r][c];
                const cellDiv = document.createElement('div');
                cellDiv.className = 'grid-cell';
                cellDiv.dataset.row = r;
                cellDiv.dataset.col = c;

                if (!cellData) {
                    cellDiv.classList.add('cell-empty');
                } else {
                    cellDiv.classList.add('cell-word');

                    if (cellData.number) {
                        const numSpan = document.createElement('span');
                        numSpan.className = 'grid-cell-num';
                        numSpan.textContent = cellData.number;
                        cellDiv.appendChild(numSpan);
                    }

                    const input = document.createElement('input');
                    input.type = 'text';
                    input.maxLength = 1;
                    input.className = 'grid-cell-input';
                    input.value = cellData.userValue || '';
                    input.autocomplete = 'off';
                    input.spellcheck = false;

                    input.addEventListener('focus', () => handleCellFocus(r, c));
                    input.addEventListener('click', () => handleCellClick(r, c));
                    input.addEventListener('keydown', (e) => handleKeyDown(e, r, c));
                    input.addEventListener('input', (e) => handleInput(e, r, c));

                    cellDiv.appendChild(input);
                }

                gridContainer.appendChild(cellDiv);
            }
        }
    }

    // Renderizado de las listas de definiciones (SIN revelar los títulos)
    function renderClues() {
        const acrossList = document.getElementById('clues-across');
        const downList = document.getElementById('clues-down');

        acrossList.innerHTML = '';
        downList.innerHTML = '';

        placedWords.forEach(w => {
            const li = document.createElement('li');
            li.className = 'clue-item';
            li.dataset.wordId = w.id;
            li.innerHTML = `<span class="clue-number">${w.id}.</span> <span>${w.clue}</span>`;

            li.addEventListener('click', () => {
                selectWord(w.id);
            });

            if (w.direction === 'across') {
                acrossList.appendChild(li);
            } else {
                downList.appendChild(li);
            }
        });
    }

    // -------------------------------------------------------------------------
    // 4. Lógica de Interacción y Navegación
    // -------------------------------------------------------------------------
    function handleCellFocus(r, c) {
        if (activeCell.row === r && activeCell.col === c) return;
        activeCell = { row: r, col: c };

        const cellData = gridMatrix[r][c];
        if (!cellData) return;

        const hasAcross = cellData.words.some(w => w.direction === 'across');
        const hasDown = cellData.words.some(w => w.direction === 'down');

        if (activeDirection === 'across' && !hasAcross && hasDown) {
            activeDirection = 'down';
        } else if (activeDirection === 'down' && !hasDown && hasAcross) {
            activeDirection = 'across';
        }

        updateHighlights();
    }

    function handleCellClick(r, c) {
        const cellData = gridMatrix[r][c];
        if (!cellData) return;

        if (activeCell.row === r && activeCell.col === c) {
            const hasAcross = cellData.words.some(w => w.direction === 'across');
            const hasDown = cellData.words.some(w => w.direction === 'down');
            if (hasAcross && hasDown) {
                activeDirection = activeDirection === 'across' ? 'down' : 'across';
                updateHighlights();
            }
        }
    }

    function selectWord(wordId) {
        const wordObj = placedWords.find(w => w.id === wordId);
        if (!wordObj) return;

        activeDirection = wordObj.direction;
        activeCell = { row: wordObj.row, col: wordObj.col };

        const cellDiv = document.querySelector(`.grid-cell[data-row="${wordObj.row}"][data-col="${wordObj.col}"]`);
        if (cellDiv) {
            const input = cellDiv.querySelector('input');
            if (input) input.focus();
        }

        updateHighlights();
    }

    function updateHighlights() {
        document.querySelectorAll('.grid-cell').forEach(el => {
            el.classList.remove('cell-active', 'cell-word');
        });
        document.querySelectorAll('.clue-item').forEach(el => {
            el.classList.remove('active');
        });

        if (activeCell.row === null || activeCell.col === null) return;
        const cellData = gridMatrix[activeCell.row][activeCell.col];
        if (!cellData) return;

        let currentWordInfo = cellData.words.find(w => w.direction === activeDirection);
        if (!currentWordInfo && cellData.words.length > 0) {
            currentWordInfo = cellData.words[0];
            activeDirection = currentWordInfo.direction;
        }

        if (currentWordInfo) {
            activeWordObj = placedWords.find(w => w.id === currentWordInfo.wordId);
        } else {
            activeWordObj = null;
        }

        const activeDiv = document.querySelector(`.grid-cell[data-row="${activeCell.row}"][data-col="${activeCell.col}"]`);
        if (activeDiv) activeDiv.classList.add('cell-active');

        if (activeWordObj) {
            const dr = activeWordObj.direction === 'down' ? 1 : 0;
            const dc = activeWordObj.direction === 'across' ? 1 : 0;

            for (let i = 0; i < activeWordObj.length; i++) {
                const r = activeWordObj.row + dr * i;
                const c = activeWordObj.col + dc * i;
                const wordDiv = document.querySelector(`.grid-cell[data-row="${r}"][data-col="${c}"]`);
                if (wordDiv && !wordDiv.classList.contains('cell-active')) {
                    wordDiv.classList.add('cell-word');
                }
            }

            const clueLi = document.querySelector(`.clue-item[data-word-id="${activeWordObj.id}"]`);
            if (clueLi) {
                clueLi.classList.add('active');
                clueLi.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            document.getElementById('active-clue-tag').textContent = `${activeWordObj.id} ${activeWordObj.direction === 'across' ? 'Horizontal' : 'Vertical'}`;
            document.getElementById('active-clue-text').textContent = activeWordObj.clue;
        }
    }

    function handleKeyDown(e, r, c) {
        const key = e.key;

        if (key === 'ArrowRight') {
            e.preventDefault();
            navigateCell(r, c + 1);
        } else if (key === 'ArrowLeft') {
            e.preventDefault();
            navigateCell(r, c - 1);
        } else if (key === 'ArrowDown') {
            e.preventDefault();
            navigateCell(r + 1, c);
        } else if (key === 'ArrowUp') {
            e.preventDefault();
            navigateCell(r - 1, c);
        } else if (key === 'Backspace') {
            const input = e.target;
            if (input.value === '') {
                e.preventDefault();
                const dr = activeDirection === 'down' ? -1 : 0;
                const dc = activeDirection === 'across' ? -1 : 0;
                navigateCell(r + dr, c + dc);
            } else {
                input.value = '';
                gridMatrix[r][c].userValue = '';
                checkWordCompletion();
            }
        } else if (key === 'Tab') {
            e.preventDefault();
            if (activeWordObj) {
                const currIndex = placedWords.findIndex(w => w.id === activeWordObj.id);
                const nextIndex = e.shiftKey ? 
                    (currIndex - 1 + placedWords.length) % placedWords.length : 
                    (currIndex + 1) % placedWords.length;
                selectWord(placedWords[nextIndex].id);
            }
        }
    }

    function handleInput(e, r, c) {
        const input = e.target;
        let val = input.value.toUpperCase();
        
        val = val.replace(/[^A-Z]/g, '');
        input.value = val;
        gridMatrix[r][c].userValue = val;

        if (val !== '') {
            playSound('type');
            const dr = activeDirection === 'down' ? 1 : 0;
            const dc = activeDirection === 'across' ? 1 : 0;
            navigateCell(r + dr, c + dc);
        }

        checkWordCompletion();
    }

    function navigateCell(r, c) {
        if (r < 0 || r >= gridMatrix.length || c < 0 || c >= gridMatrix[0].length) return;
        if (!gridMatrix[r][c]) return;

        const targetDiv = document.querySelector(`.grid-cell[data-row="${r}"][data-col="${c}"]`);
        if (targetDiv) {
            const input = targetDiv.querySelector('input');
            if (input) input.focus();
        }
    }

    // -------------------------------------------------------------------------
    // 5. Verificación de Respuestas y Pistas
    // -------------------------------------------------------------------------
    function checkAnswers() {
        let totalLetters = 0;
        let correctLetters = 0;
        let hasErrors = false;

        document.querySelectorAll('.grid-cell').forEach(cellDiv => {
            const r = parseInt(cellDiv.dataset.row);
            const c = parseInt(cellDiv.dataset.col);
            const cellData = gridMatrix[r]?.[c];

            if (cellData) {
                totalLetters++;
                const input = cellDiv.querySelector('input');
                const userVal = cellData.userValue.toUpperCase();

                if (userVal !== '') {
                    if (userVal === cellData.solution) {
                        cellDiv.classList.add('cell-correct');
                        cellDiv.classList.remove('cell-incorrect');
                        correctLetters++;
                    } else {
                        cellDiv.classList.add('cell-incorrect');
                        cellDiv.classList.remove('cell-correct');
                        hasErrors = true;
                    }
                }
            }
        });

        if (hasErrors) {
            playSound('wrong');
        } else if (correctLetters > 0) {
            playSound('correct');
        }

        updateProgress();
        checkVictoryCondition();
    }

    function revealCell() {
        if (activeCell.row === null || activeCell.col === null) return;
        const cellData = gridMatrix[activeCell.row][activeCell.col];
        if (!cellData) return;

        cellData.userValue = cellData.solution;
        hintsUsed++;

        const cellDiv = document.querySelector(`.grid-cell[data-row="${activeCell.row}"][data-col="${activeCell.col}"]`);
        if (cellDiv) {
            const input = cellDiv.querySelector('input');
            if (input) input.value = cellData.solution;
            cellDiv.classList.add('cell-hinted', 'cell-correct');
        }

        playSound('correct');
        checkWordCompletion();
        checkVictoryCondition();
    }

    function revealWord() {
        if (!activeWordObj) return;

        const dr = activeWordObj.direction === 'down' ? 1 : 0;
        const dc = activeWordObj.direction === 'across' ? 1 : 0;
        hintsUsed++;

        for (let i = 0; i < activeWordObj.length; i++) {
            const r = activeWordObj.row + dr * i;
            const c = activeWordObj.col + dc * i;
            const cellData = gridMatrix[r][c];

            cellData.userValue = cellData.solution;
            const cellDiv = document.querySelector(`.grid-cell[data-row="${r}"][data-col="${c}"]`);
            if (cellDiv) {
                const input = cellDiv.querySelector('input');
                if (input) input.value = cellData.solution;
                cellDiv.classList.add('cell-hinted', 'cell-correct');
            }
        }

        playSound('correct');
        checkWordCompletion();
        checkVictoryCondition();
    }

    function resetGrid() {
        if (!confirm('¿Estás seguro de que deseas reiniciar todo el crucigrama?')) return;

        gridMatrix.forEach(row => {
            row.forEach(cell => {
                if (cell) {
                    cell.userValue = '';
                }
            });
        });

        document.querySelectorAll('.grid-cell-input').forEach(input => {
            input.value = '';
        });

        document.querySelectorAll('.grid-cell').forEach(cellDiv => {
            cellDiv.classList.remove('cell-correct', 'cell-incorrect', 'cell-hinted', 'cell-active', 'cell-word');
        });

        document.querySelectorAll('.clue-item').forEach(li => {
            li.classList.remove('completed', 'active');
        });

        secondsElapsed = 0;
        score = 0;
        hintsUsed = 0;
        updateTimerDisplay();
        updateProgress();
    }

    function checkWordCompletion() {
        placedWords.forEach(w => {
            const dr = w.direction === 'down' ? 1 : 0;
            const dc = w.direction === 'across' ? 1 : 0;
            let isComplete = true;

            for (let i = 0; i < w.length; i++) {
                const r = w.row + dr * i;
                const c = w.col + dc * i;
                if (gridMatrix[r][c].userValue !== w.answer[i]) {
                    isComplete = false;
                    break;
                }
            }

            const clueLi = document.querySelector(`.clue-item[data-word-id="${w.id}"]`);
            if (clueLi) {
                if (isComplete) {
                    clueLi.classList.add('completed');
                } else {
                    clueLi.classList.remove('completed');
                }
            }
        });

        updateProgress();
    }

    function updateProgress() {
        let totalCells = 0;
        let correctCells = 0;

        gridMatrix.forEach(row => {
            row.forEach(cell => {
                if (cell) {
                    totalCells++;
                    if (cell.userValue === cell.solution) {
                        correctCells++;
                    }
                }
            });
        });

        const percentage = Math.round((correctCells / totalCells) * 100);
        document.getElementById('progress-text').textContent = `${percentage}%`;
        document.getElementById('progress-fill').style.width = `${percentage}%`;

        score = Math.max(0, correctCells * 10 - hintsUsed * 15);
        document.getElementById('score-display').textContent = `${score} pts`;
    }

    function checkVictoryCondition() {
        let allCorrect = true;

        gridMatrix.forEach(row => {
            row.forEach(cell => {
                if (cell && cell.userValue !== cell.solution) {
                    allCorrect = false;
                }
            });
        });

        if (allCorrect) {
            stopTimer();
            playSound('victory');
            showVictoryModal();
        }
    }

    // -------------------------------------------------------------------------
    // 6. Temporizador y Modales
    // -------------------------------------------------------------------------
    function startTimer() {
        if (timerInterval) clearInterval(timerInterval);
        secondsElapsed = 0;
        timerInterval = setInterval(() => {
            secondsElapsed++;
            updateTimerDisplay();
        }, 1000);
    }

    function stopTimer() {
        if (timerInterval) clearInterval(timerInterval);
    }

    function updateTimerDisplay() {
        const mins = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
        const secs = (secondsElapsed % 60).toString().padStart(2, '0');
        document.getElementById('timer-display').textContent = `${mins}:${secs}`;
    }

    function showVictoryModal() {
        const mins = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
        const secs = (secondsElapsed % 60).toString().padStart(2, '0');

        document.getElementById('m-stat-time').textContent = `${mins}:${secs}`;
        document.getElementById('m-stat-score').textContent = `${score} pts`;
        document.getElementById('m-stat-hints').textContent = hintsUsed;
        document.getElementById('m-stat-acc').textContent = `100%`;

        document.getElementById('victory-modal').classList.remove('hidden');
        triggerConfetti();
    }

    function hideVictoryModal() {
        document.getElementById('victory-modal').classList.add('hidden');
    }

    // Animación de Confeti
    function triggerConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];

        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                vy: Math.random() * 3 + 2,
                vx: Math.random() * 2 - 1,
                rot: Math.random() * 360
            });
        }

        let animationFrame;
        function renderConfetti() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.y += p.vy;
                p.x += p.vx;
                p.rot += 2;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rot * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            });

            if (particles.some(p => p.y < canvas.height)) {
                animationFrame = requestAnimationFrame(renderConfetti);
            }
        }
        renderConfetti();
    }

    // -------------------------------------------------------------------------
    // 7. Event Listeners de Botones de la Interfaz
    // -------------------------------------------------------------------------
    document.getElementById('btn-check').addEventListener('click', checkAnswers);
    document.getElementById('btn-hint-letter').addEventListener('click', revealCell);
    document.getElementById('btn-hint-word').addEventListener('click', revealWord);
    document.getElementById('btn-reset').addEventListener('click', resetGrid);
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    // Toggle Sonido
    document.getElementById('btn-sound').addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        document.querySelector('.sound-on').classList.toggle('hidden', !soundEnabled);
        document.querySelector('.sound-off').classList.toggle('hidden', soundEnabled);
    });

    // Toggle Tema Oscuro/Claro
    document.getElementById('btn-theme').addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        document.querySelector('.theme-sun').classList.toggle('hidden', isDark);
        document.querySelector('.theme-moon').classList.toggle('hidden', !isDark);
    });

    // Modal Events
    document.getElementById('btn-modal-restart').addEventListener('click', () => {
        hideVictoryModal();
        resetGrid();
    });
    document.getElementById('btn-modal-close').addEventListener('click', hideVictoryModal);

    // -------------------------------------------------------------------------
    // 8. Inicialización Inicial
    // -------------------------------------------------------------------------
    buildLayout();
    renderGrid();
    renderClues();
    startTimer();
});
