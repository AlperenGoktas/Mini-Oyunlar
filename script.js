// Modal işlemleri
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

// Modal kapatma
closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (event) => {
    if (event.target === modal) modal.style.display = 'none';
}

// Mesaj gösterme fonksiyonu
function showMessage(text, type = 'info', duration = 2000) {
    // Varolan mesajı kaldır
    const existingMessage = document.querySelector('.game-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const message = document.createElement('div');
    message.className = `game-message ${type}`;
    message.textContent = text;
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, duration);
}

// Oyun kartlarına tıklama
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
        const gameType = card.dataset.game;
        openGame(gameType);
    });
});

// Oyun açma fonksiyonu
function openGame(gameType) {
    modal.style.display = 'block';
    
    switch(gameType) {
        case 'blind-sort':
            initBlindSort();
            break;
        case 'bigger-smaller':
            initBiggerSmaller();
            break;
        case 'color-hunt':
            initColorHunt();
            break;
        case 'word-guess':
            initWordGuess();
            break;
        case 'number-memory':
            initNumberMemory();
            break;
        case 'find-difference':
            initFindDifference();
            break;
        case 'sequential-click':
            initSequentialClick();
            break;
        case 'rock-paper-scissors':
            initRockPaperScissors();
            break;
        case 'color-memory':
            initColorMemory();
            break;
        case 'memory-cards':
            initMemoryCards();
            break;
        case 'minesweeper':
            initMinesweeper();
            break;
        case 'pattern-memory':
            initPatternMemory();
            break;
        case 'typing-speed':
            initTypingSpeed();
            break;
        case 'math-genius':
            initMathGenius();
            break;
    }
}

// 1. Kör Sıralama Oyunu
function initBlindSort() {
    modalTitle.textContent = 'Kör Sıralama';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Sıradaki Sayı</div>
                    <div class="stat-value" id="nextNumber">?</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Skor</div>
                    <div class="stat-value" id="score">0</div>
                </div>
            </div>
            <div class="number-grid" id="numberGrid"></div>
            <div class="game-controls">
                <button class="btn" onclick="startBlindSort()">Başla</button>
                <button class="btn btn-secondary" onclick="resetBlindSort()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    createNumberGrid();
}

let blindSortNumbers = [];
let currentNumber = 0;
let score = 0;

function createNumberGrid() {
    const grid = document.getElementById('numberGrid');
    grid.innerHTML = '';
    for (let i = 0; i < 10; i++) {
        const slot = document.createElement('div');
        slot.className = 'number-slot';
        slot.dataset.index = i;
        slot.addEventListener('click', () => placeNumber(i));
        grid.appendChild(slot);
    }
}

function startBlindSort() {
    blindSortNumbers = [];
    score = 0;
    currentNumber = 0;
    document.getElementById('score').textContent = score;
    createNumberGrid();
    generateNextNumber();
}

function generateNextNumber() {
    const usedSet = new Set(blindSortNumbers.filter(x => x !== undefined));
    let nextNumber = null;
    let attempts = 0;
    do {
        attempts++;
        const candidate = Math.floor(Math.random() * 50) + 1;
        if (usedSet.has(candidate)) continue; // tekrar sayı verme
        if (hasValidPlacement(candidate)) { nextNumber = candidate; break; }
    } while (attempts < 300);

    if (nextNumber === null) {
        showMessage(`Uygun sayı kalmadı! Oyun bitti. Skor: ${score}`, 'incorrect', 2500);
        setTimeout(() => resetBlindSort(), 2500);
        return;
    }

    document.getElementById('nextNumber').textContent = nextNumber;
    currentNumber = nextNumber;
}

function placeNumber(index) {
    const slot = document.querySelector(`[data-index="${index}"]`);
    if (slot.textContent !== '') return;
    // Geçerli mi kontrol et
    if (!canPlaceAtIndex(index, currentNumber)) {
        showMessage('Bu kutuya sığmaz. Başka bir yere dene.', 'incorrect', 1200);
        return;
    }
    // Yerleştir
    slot.textContent = currentNumber;
    slot.classList.add('filled');
    blindSortNumbers[index] = currentNumber;
    score++;
    document.getElementById('score').textContent = score;
    // Tüm slotlar dolduysa bitir
    const filledCount = blindSortNumbers.filter(n => n !== undefined).length;
    if (filledCount === 10) {
        showMessage(`Tebrikler! Hepsini yerleştirdin. Skor: ${score}`, 'correct', 2000);
        return;
    }
    // Yeni sayı üret
    setTimeout(() => {
        generateNextNumber();
    }, 300);
}

function canPlaceAtIndex(index, number) {
    // soldaki en yakın dolu değeri bul
    let leftValue;
    for (let i = index - 1; i >= 0; i--) {
        if (blindSortNumbers[i] !== undefined) { leftValue = blindSortNumbers[i]; break; }
    }
    // sağdaki en yakın dolu değeri bul
    let rightValue;
    for (let i = index + 1; i < 10; i++) {
        if (blindSortNumbers[i] !== undefined) { rightValue = blindSortNumbers[i]; break; }
    }
    if (leftValue !== undefined && number < leftValue) return false;
    if (rightValue !== undefined && number > rightValue) return false;
    return true;
}

function hasValidPlacement(number) {
    for (let i = 0; i < 10; i++) {
        if (blindSortNumbers[i] === undefined) {
            if (canPlaceAtIndex(i, number)) return true;
        }
    }
    return false;
}

function isSorted(arr) {
    const filtered = arr.filter(num => num !== undefined);
    for (let i = 1; i < filtered.length; i++) {
        if (filtered[i] < filtered[i-1]) return false;
    }
    return true;
}

function resetBlindSort() {
    blindSortNumbers = [];
    score = 0;
    currentNumber = 0;
    document.getElementById('score').textContent = score;
    document.getElementById('nextNumber').textContent = '?';
    createNumberGrid();
}

// 2. Büyük mü, Küçük mü? Oyunu
function initBiggerSmaller() {
    modalTitle.textContent = 'Büyük mü, Küçük mü?';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Skor</div>
                    <div class="stat-value" id="biggerScore">0</div>
                </div>
            </div>
            <div class="game-area">
                <div style="font-size: 3rem; font-weight: bold; margin: 20px;" id="currentNumber">?</div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="guessBigger()">Büyük</button>
                <button class="btn" onclick="guessSmaller()">Küçük</button>
                <button class="btn btn-secondary" onclick="resetBiggerSmaller()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    resetBiggerSmaller();
}

let biggerSmallerScore = 0;
let currentBiggerNumber = 0;
let nextBiggerNumber = 0;

function resetBiggerSmaller() {
    biggerSmallerScore = 0;
    document.getElementById('biggerScore').textContent = biggerSmallerScore;
    currentBiggerNumber = Math.floor(Math.random() * 50) + 1;
    document.getElementById('currentNumber').textContent = currentBiggerNumber;
    generateNextBiggerNumber();
}

function generateNextBiggerNumber() {
    do {
        nextBiggerNumber = Math.floor(Math.random() * 50) + 1;
    } while (nextBiggerNumber === currentBiggerNumber);
}

function guessBigger() {
    generateNextBiggerNumber();
    if (nextBiggerNumber > currentBiggerNumber) {
        biggerSmallerScore++;
        showMessage('Doğru!', 'correct', 1000);
    } else {
        showMessage(`Yanlış! Sayı ${nextBiggerNumber} idi. Oyun bitti! Skorun: ${biggerSmallerScore}`, 'incorrect', 3000);
        setTimeout(() => {
            resetBiggerSmaller();
        }, 3000);
        return;
    }
    document.getElementById('biggerScore').textContent = biggerSmallerScore;
    currentBiggerNumber = nextBiggerNumber;
    document.getElementById('currentNumber').textContent = currentBiggerNumber;
}

function guessSmaller() {
    generateNextBiggerNumber();
    if (nextBiggerNumber < currentBiggerNumber) {
        biggerSmallerScore++;
        showMessage('Doğru!', 'correct', 1000);
    } else {
        showMessage(`Yanlış! Sayı ${nextBiggerNumber} idi. Oyun bitti! Skorun: ${biggerSmallerScore}`, 'incorrect', 3000);
        setTimeout(() => {
            resetBiggerSmaller();
        }, 3000);
        return;
    }
    document.getElementById('biggerScore').textContent = biggerSmallerScore;
    currentBiggerNumber = nextBiggerNumber;
    document.getElementById('currentNumber').textContent = currentBiggerNumber;
}

// 3. Renk Avı Oyunu
function initColorHunt() {
    modalTitle.textContent = 'Renk Avı';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Skor</div>
                    <div class="stat-value" id="colorScore">0</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Süre</div>
                    <div class="stat-value" id="colorTime">30</div>
                </div>
            </div>
            <div class="game-area">
                <div style="margin-bottom: 20px;">
                    <span style="font-size: 1.2rem;">Hedef: </span>
                    <span id="targetColor" style="font-size: 1.5rem; font-weight: bold;">?</span>
                </div>
                <div class="color-grid" id="colorGrid"></div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startColorHunt()">Başla</button>
                <button class="btn btn-secondary" onclick="resetColorHunt()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    resetColorHunt();
}

let colorScore = 0;
let colorTime = 30;
let colorTimer = null;
let targetColor = '';
const colors = ['Kırmızı', 'Mavi', 'Yeşil', 'Sarı', 'Turuncu', 'Mor', 'Pembe', 'Kahverengi'];

function resetColorHunt() {
    colorScore = 0;
    colorTime = 30;
    document.getElementById('colorScore').textContent = colorScore;
    document.getElementById('colorTime').textContent = colorTime;
    document.getElementById('targetColor').textContent = '?';
    if (colorTimer) clearInterval(colorTimer);
    createColorGrid();
}

function createColorGrid() {
    const grid = document.getElementById('colorGrid');
    grid.innerHTML = '';
    for (let i = 0; i < 8; i++) {
        const box = document.createElement('div');
        box.className = 'color-box';
        box.style.backgroundColor = getColorValue(colors[i]);
        box.dataset.color = colors[i];
        box.addEventListener('click', () => checkColor(colors[i]));
        grid.appendChild(box);
    }
}

function getColorValue(colorName) {
    const colorMap = {
        'Kırmızı': '#ff4444',
        'Mavi': '#4444ff',
        'Yeşil': '#44ff44',
        'Sarı': '#ffff44',
        'Turuncu': '#ff8844',
        'Mor': '#8844ff',
        'Pembe': '#ff44ff',
        'Kahverengi': '#884444'
    };
    return colorMap[colorName];
}

function startColorHunt() {
    resetColorHunt();
    generateNewTarget();
    colorTimer = setInterval(() => {
        colorTime--;
        document.getElementById('colorTime').textContent = colorTime;
        if (colorTime <= 0) {
            clearInterval(colorTimer);
            showMessage(`Süre doldu! Skorun: ${colorScore}`, 'incorrect', 3000);
        }
    }, 1000);
}

function generateNewTarget() {
    // Hedef metni kullanılan 8 renkten biri, metnin rengi başka rastgele renk olsun
    targetColor = colors[Math.floor(Math.random() * colors.length)];
    const targetEl = document.getElementById('targetColor');
    targetEl.textContent = targetColor;
    const randomTextColor = colors[Math.floor(Math.random() * colors.length)];
    targetEl.style.color = getColorValue(randomTextColor);
}

function checkColor(clickedColor) {
    if (colorTime <= 0) return;
    
    if (clickedColor === targetColor) {
        colorScore++;
        document.getElementById('colorScore').textContent = colorScore;
        showMessage('Doğru!', 'correct', 500);
        const box = document.querySelector(`[data-color="${clickedColor}"]`);
        box.classList.add('correct');
        setTimeout(() => {
            box.classList.remove('correct');
            generateNewTarget();
        }, 500);
    } else {
        showMessage(`Yanlış! Hedef ${targetColor} idi.`, 'incorrect', 1500);
    }
}

// 4. Kelime Tahmini Oyunu
function initWordGuess() {
    modalTitle.textContent = 'Kelime Tahmini';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Kalan Hak</div>
                    <div class="stat-value" id="lives">6</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Skor</div>
                    <div class="stat-value" id="wordScore">0</div>
                </div>
            </div>
            <div class="game-area">
                <div class="word-display" id="wordDisplay"></div>
                <div class="letter-grid" id="letterGrid"></div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startWordGuess()">Başla</button>
                <button class="btn btn-secondary" onclick="resetWordGuess()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    resetWordGuess();
}

let wordScore = 0;
let lives = 10;
let currentWord = '';
let guessedLetters = [];
let wordDisplay = '';

// 5 harf ve altı basit Türkçe kelimeler; tekrar etmemesi için sonKullanılan havuzu tutacağız
const baseWords = ['ELMA','ARMUT','MUZ','ERİK','İNCİR','KİRAZ','KAVUN','KİVİ','NAR','AYVA','BALIK','MASA','LAMBA','KALEM','KAĞIT','KUPA','TAŞ','TOP','RENK','MAVİ','SARI','MOR','PEMBE','GÜL','GÖL','DENİZ','IRMAK','KÖY','ŞEHİR','EV','ODA','KAPI','CAM','TAHTA','SANDIK','BERE','ATKI','KAHVE','ÇAY','SÜT','EKMEK','PEYNİR','BAL','YUMURTA','BEYAZ','SİYAH','GRİ','AĞAÇ','DAL','YAPRAK','KEDİ','KUŞ','ARABA','YOL','EVİM','ODA1','KAPI1'].filter(w=>w.length<=5);
let wordPool = shuffleArray(baseWords);

function resetWordGuess() {
    wordScore = 0;
    lives = 10;
    guessedLetters = [];
    document.getElementById('wordScore').textContent = wordScore;
    document.getElementById('lives').textContent = lives;
    createLetterGrid();
}

function startWordGuess() {
    resetWordGuess();
    if (wordPool.length === 0) {
        wordPool = shuffleArray(baseWords.filter(w => w.length <= 5));
    }
    // Son kelime tekrarını önle
    let candidate = wordPool.pop();
    if (candidate === currentWord && wordPool.length>0) {
        const alt = wordPool.pop();
        wordPool.push(candidate);
        candidate = alt;
    }
    currentWord = candidate;
    updateWordDisplay();
    showMessage('Oyun başladı!', 'info', 1500);
}

function updateWordDisplay() {
    wordDisplay = '';
    for (let letter of currentWord) {
        if (guessedLetters.includes(letter)) {
            wordDisplay += letter;
        } else {
            wordDisplay += '_';
        }
    }
    document.getElementById('wordDisplay').textContent = wordDisplay;
}

function createLetterGrid() {
    const grid = document.getElementById('letterGrid');
    grid.innerHTML = '';
    const letters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
    
    for (let letter of letters) {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.textContent = letter;
        btn.addEventListener('click', () => guessLetter(letter));
        grid.appendChild(btn);
    }
}

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function guessLetter(letter) {
    if (guessedLetters.includes(letter) || lives <= 0) return;
    
    guessedLetters.push(letter);
    const btn = event.target;
    btn.classList.add('used');
    
    if (currentWord.includes(letter)) {
        showMessage('Doğru harf!', 'correct', 1000);
        updateWordDisplay();
        
        if (!wordDisplay.includes('_')) {
            wordScore++;
            document.getElementById('wordScore').textContent = wordScore;
            showMessage('Tebrikler! Kelimeyi buldun!', 'correct', 2000);
            setTimeout(() => {
                startWordGuess();
            }, 2000);
        }
    } else {
        lives--;
        document.getElementById('lives').textContent = lives;
        showMessage('Yanlış harf!', 'incorrect', 1000);
        
        if (lives <= 0) {
            showMessage(`Oyun bitti! Kelime: ${currentWord}`, 'incorrect', 3000);
            setTimeout(() => {
                resetWordGuess();
            }, 3000);
        }
    }
}

function initNumberMemory() {
    modalTitle.textContent = 'Sayı Hafızası';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Seviye</div><div class="stat-value" id="nmLevel">1</div></div>
            </div>
            <div class="game-area" style="flex-direction: column; gap: 16px;">
                <div class="display-box" id="nmSequence">Hazır?</div>
                <div class="display-box" id="nmInput">-</div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startNumberMemory()">Başla</button>
                <button class="btn btn-secondary" onclick="resetNumberMemory()">Yeniden Başla</button>
            </div>
            <div class="keypad" style="margin-top: 14px;">
                <button onclick="nmPress('1')">1</button>
                <button onclick="nmPress('2')">2</button>
                <button onclick="nmPress('3')">3</button>
                <button onclick="nmPress('4')">4</button>
                <button onclick="nmPress('5')">5</button>
                <button onclick="nmPress('6')">6</button>
                <button onclick="nmPress('7')">7</button>
                <button onclick="nmPress('8')">8</button>
                <button onclick="nmPress('9')">9</button>
            </div>
        </div>
    `;
    resetNumberMemory();
}

function initFindDifference() {
    modalTitle.textContent = 'Farkı Bul';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Seviye</div><div class="stat-value" id="fdLevel">1</div></div>
                <div class="stat-item"><div class="stat-label">Skor</div><div class="stat-value" id="fdScore">0</div></div>
            </div>
            <div class="game-area" id="fdArea"></div>
            <div class="game-controls">
                <button class="btn" onclick="startFindDifference()">Başla</button>
                <button class="btn btn-secondary" onclick="resetFindDifference()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetFindDifference();
}

function initSequentialClick() {
    modalTitle.textContent = 'Sıralı Tıklama';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Sıradaki</div><div class="stat-value" id="scNext">1</div></div>
                <div class="stat-item"><div class="stat-label">Süre</div><div class="stat-value" id="scTime">0.0</div></div>
            </div>
            <div class="game-area" id="scArea"></div>
            <div class="game-controls">
                <button class="btn" onclick="startSequentialClick()">Başla</button>
                <button class="btn btn-secondary" onclick="resetSequentialClick()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetSequentialClick();
}

// 8. Taş-Kağıt-Makas Oyunu
function initRockPaperScissors() {
    modalTitle.textContent = 'Taş-Kağıt-Makas';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Sen</div>
                    <div class="stat-value" id="playerScore">0</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Bilgisayar</div>
                    <div class="stat-value" id="computerScore">0</div>
                </div>
            </div>
            <div class="game-area" style="display:flex; align-items:center; justify-content:space-between; gap:20px;">
                <div style="flex:1; text-align:center;">
                    <div class="rps-hand" id="playerChoice" style="font-size: 3rem;">❓</div>
                    <div style="margin-top:8px; font-weight:600;">Sen</div>
                </div>
                <div style="flex:0; font-size: 1.2rem; font-weight:700; position:relative; top: 60px;" id="result">VS</div>
                <div style="flex:1; text-align:center;">
                    <div class="rps-hand" id="computerChoice" style="font-size: 3rem;">❓</div>
                    <div style="margin-top:8px; font-weight:600;">Bilgisayar</div>
                </div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startRPS()">Başla</button>
                <button class="btn" onclick="playRPS('✊')" style="font-size: 1.5rem;">✊</button>
                <button class="btn" onclick="playRPS('✋')" style="font-size: 1.5rem;">✋</button>
                <button class="btn" onclick="playRPS('✌️')" style="font-size: 1.5rem;">✌️</button>
                <button class="btn btn-secondary" onclick="resetRPS()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    resetRPS();
}

let playerScore = 0;
let computerScore = 0;
let rpsStarted = false;

function resetRPS() {
    playerScore = 0;
    computerScore = 0;
    rpsStarted = false;
    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('computerScore').textContent = computerScore;
    document.getElementById('computerChoice').textContent = '❓';
    document.getElementById('playerChoice').textContent = '❓';
    document.getElementById('result').textContent = 'VS';
}

function startRPS() {
    rpsStarted = true;
    showMessage('Başladı! Hamleni seç.', 'info', 1200);
}

function playRPS(playerChoice) {
    if (!rpsStarted) { showMessage('Önce Başla butonuna basın.', 'info', 1200); return; }
    const choices = ['✊', '✋', '✌️'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    document.getElementById('playerChoice').textContent = playerChoice;
    document.getElementById('computerChoice').textContent = computerChoice;
    document.getElementById('playerChoice').classList.add('animate');
    document.getElementById('computerChoice').classList.add('animate');
    
    const result = getRPSResult(playerChoice, computerChoice);
    document.getElementById('result').textContent = result;
    
    if (result === 'Kazandın!') {
        playerScore++;
        showMessage('Kazandın!', 'correct', 1500);
    } else if (result === 'Kaybettin!') {
        computerScore++;
        showMessage('Kaybettin!', 'incorrect', 1500);
    } else {
        showMessage('Berabere!', 'info', 1500);
    }
    
    document.getElementById('playerScore').textContent = playerScore;
    document.getElementById('computerScore').textContent = computerScore;
    
    if (playerScore >= 5 || computerScore >= 5) {
        const winner = playerScore >= 5 ? 'Sen' : 'Bilgisayar';
        showMessage(`Oyun bitti! ${winner} kazandı!`, 'info', 3000);
        setTimeout(() => {
            resetRPS();
        }, 3000);
    }

    setTimeout(() => {
        document.getElementById('playerChoice').classList.remove('animate');
        document.getElementById('computerChoice').classList.remove('animate');
    }, 180);
}

function getRPSResult(player, computer) {
    if (player === computer) return 'Berabere!';
    
    if ((player === '✊' && computer === '✌️') ||
        (player === '✋' && computer === '✊') ||
        (player === '✌️' && computer === '✋')) {
        return 'Kazandın!';
    }
    
    return 'Kaybettin!';
}

function initColorMemory() {
    modalTitle.textContent = 'Renk Hafızası';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Seviye</div><div class="stat-value" id="cmLevel">1</div></div>
            </div>
            <div class="game-area">
                <div class="color-pads">
                    <div class="pad red" onclick="cmPress(0)"></div>
                    <div class="pad blue" onclick="cmPress(1)"></div>
                    <div class="pad green" onclick="cmPress(2)"></div>
                    <div class="pad yellow" onclick="cmPress(3)"></div>
                    <div class="pad purple" onclick="cmPress(4)"></div>
                    <div class="pad cyan" onclick="cmPress(5)"></div>
                </div>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startColorMemory()">Başla</button>
                <button class="btn btn-secondary" onclick="resetColorMemory()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetColorMemory();
}

function initMemoryCards() {
    modalTitle.textContent = 'Hafıza Kartları';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Hamle</div><div class="stat-value" id="mcMoves">0</div></div>
                <div class="stat-item"><div class="stat-label">Bulunan</div><div class="stat-value" id="mcFound">0 / 8</div></div>
            </div>
            <div class="memory-grid" id="mcGrid"></div>
            <div class="game-controls">
                <button class="btn" onclick="startMemoryCards()">Başla</button>
                <button class="btn btn-secondary" onclick="resetMemoryCards()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetMemoryCards();
}

function initMinesweeper() {
    modalTitle.textContent = 'Mayın Tarlası';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Seviye</div><div class="stat-value" id="msLevel">1</div></div>
                <div class="stat-item"><div class="stat-label">Kalan Mayın</div><div class="stat-value" id="msMines">10</div></div>
            </div>
            <div class="mines-grid" id="msGrid"></div>
            <div class="game-controls">
                <button class="btn" onclick="startMinesweeper()">Başla</button>
                <button class="btn btn-secondary" onclick="resetMinesweeper()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetMinesweeper();
}

// -------------------- NEW GAMES LOGIC (implementation) --------------------
// Number Memory state & functions
let nmLevel = 1, nmSequence = '', nmInput = '';
function resetNumberMemory() {
    nmLevel = 1; nmSequence = ''; nmInput = '';
    document.getElementById('nmLevel').textContent = nmLevel;
    document.getElementById('nmSequence').textContent = 'Hazır?';
    document.getElementById('nmInput').textContent = '-';
}
function startNumberMemory() {
    nmSequence = '';
    for (let i = 0; i < nmLevel; i++) nmSequence += String(Math.floor(Math.random()*9)+1);
    document.getElementById('nmSequence').textContent = nmSequence;
    document.getElementById('nmInput').textContent = '';
    nmInput = '';
    setTimeout(()=>{ document.getElementById('nmSequence').textContent = '...'; }, Math.max(1000, nmLevel*600));
}
function nmPress(d) {
    if (!document.getElementById('nmSequence')) return;
    nmInput += d;
    document.getElementById('nmInput').textContent = nmInput;
    if (nmInput.length === nmSequence.length) {
        if (nmInput === nmSequence) {
            showMessage('Doğru!', 'correct', 1000);
            nmLevel++;
            document.getElementById('nmLevel').textContent = nmLevel;
            startNumberMemory();
        } else {
            showMessage(`Yanlış! Dizilim ${nmSequence} idi.`, 'incorrect', 2000);
            resetNumberMemory();
        }
    }
}

// Find Difference state & functions (daha kolay başlangıç)
let fdLevel = 1, fdScore = 0;
function resetFindDifference(){ fdLevel = 1; fdScore = 0; updateFDStats(); renderFindDifference(); }
function updateFDStats(){ if(document.getElementById('fdLevel')) document.getElementById('fdLevel').textContent = fdLevel; if(document.getElementById('fdScore')) document.getElementById('fdScore').textContent = fdScore; }
function startFindDifference(){ fdLevel = 1; fdScore = 0; updateFDStats(); renderFindDifference(); }
function renderFindDifference(){
    const area = document.getElementById('fdArea'); if(!area) return; area.innerHTML = '';
    const size = Math.min(2 + Math.floor((fdLevel-1)/2), 6); // lvl1-2:2x2, lvl3-4:3x3, lvl5-6:4x4 ...
    area.style.display = 'grid';
    area.style.gridTemplateColumns = `repeat(${size}, 60px)`;
    area.style.gap = '10px';
    const baseHue = Math.floor(Math.random()*360);
    const oddIndex = Math.floor(Math.random() * size * size);
    for (let i=0;i<size*size;i++){
        const div = document.createElement('div');
        div.style.width='60px';div.style.height='60px';div.style.borderRadius='10px';div.style.cursor='pointer';
        const isOdd = i===oddIndex;
        const delta = size<=3 ? 14 : size<=4 ? 10 : 6; // küçük gridte fark daha belirgin
        const color = `hsl(${baseHue}, 70%, ${isOdd? 50+delta : 50}%)`;
        div.style.background = color;
        div.onclick = ()=>{
            if (isOdd){
                fdScore++; fdLevel++;
                showMessage('Doğru!', 'correct', 800);
                updateFDStats(); renderFindDifference();
            }
            else {
                showMessage('Yanlış! Yeniden başlatılıyor...', 'incorrect', 600);
                setTimeout(()=>{ resetFindDifference(); }, 600);
            }
        }
        area.appendChild(div);
    }
}

// Sequential Click
let scNext = 1, scTimer=null, scStartTs=0;
function resetSequentialClick(){ scNext=1; updateSC(); renderSC(); stopSCTimer(); }
function startSequentialClick(){ resetSequentialClick(); startSCTimer(); }
function updateSC(){ if(document.getElementById('scNext')) document.getElementById('scNext').textContent = scNext; }
function renderSC(){
    const area = document.getElementById('scArea'); if(!area) return; area.innerHTML='';
    const nums = Array.from({length:12}, (_,i)=>i+1).sort(()=>Math.random()-0.5);
    area.style.display='grid'; area.style.gridTemplateColumns='repeat(4, 60px)'; area.style.gap='10px';
    nums.forEach(n=>{
        const b = document.createElement('button');
        b.textContent = n; b.className='btn'; b.style.padding='10px'; b.style.borderRadius='10px'; b.style.minWidth='60px';
        b.onclick = ()=>{
            if (n===scNext){
                scNext++; updateSC();
                if (scNext===13){
                    const finalTime = document.getElementById('scTime').textContent;
                    stopSCTimer();
                    showMessage(`Bitti! Süre: ${finalTime}s`, 'correct', 2000);
                }
                b.disabled=true; b.style.opacity='0.6';
            } else { showMessage('Sıra yanlış! Baştan.', 'incorrect', 800); startSequentialClick(); }
        }
        area.appendChild(b);
    })
}
function startSCTimer(){ scStartTs=performance.now(); scTimer=setInterval(()=>{
    const s = (performance.now()-scStartTs)/1000; if(document.getElementById('scTime')) document.getElementById('scTime').textContent = s.toFixed(1);
}, 100); }
function stopSCTimer(){ if(scTimer){ clearInterval(scTimer); scTimer=null; if(document.getElementById('scTime')) document.getElementById('scTime').textContent='0.0'; } }

// Color Memory (Simon)
let cmLevel=1, cmSeq=[], cmUserIndex=0, cmActive=false;
function resetColorMemory(){ cmLevel=1; cmSeq=[]; cmUserIndex=0; cmActive=false; if(document.getElementById('cmLevel')) document.getElementById('cmLevel').textContent=cmLevel; }
function startColorMemory(){ resetColorMemory(); nextCMRound(); }
function nextCMRound(){ cmSeq.push(Math.floor(Math.random()*6)); cmUserIndex=0; if(document.getElementById('cmLevel')) document.getElementById('cmLevel').textContent=cmLevel; playCMSeq(); }
function playCMSeq(){ cmActive=false; let i=0; const pads=document.querySelectorAll('.pad'); const t=setInterval(()=>{
    pads.forEach(p=>p.classList.remove('active')); if (i>=cmSeq.length){ clearInterval(t); cmActive=true; return; }
    const idx=cmSeq[i++]; pads[idx].classList.add('active'); setTimeout(()=>pads[idx].classList.remove('active'), 300);
}, 500); }
function cmPress(i){ if(!cmActive) return; const pads=document.querySelectorAll('.pad'); pads[i].classList.add('active'); setTimeout(()=>pads[i].classList.remove('active'), 150);
    if (i===cmSeq[cmUserIndex]){ cmUserIndex++; if (cmUserIndex===cmSeq.length){ showMessage('Doğru sıra!', 'correct', 800); cmLevel++; nextCMRound(); } }
    else { showMessage('Yanlış sıra!', 'incorrect', 1200); resetColorMemory(); }
}

// Memory Cards
let mcMoves=0, mcFound=0, mcFirst=null, mcLock=false, mcValues=[];
function resetMemoryCards(){ mcMoves=0; mcFound=0; mcFirst=null; mcLock=false; updateMCStats(); buildMCGrid(); }
function startMemoryCards(){ resetMemoryCards(); }
function updateMCStats(){ if(document.getElementById('mcMoves')) document.getElementById('mcMoves').textContent=mcMoves; if(document.getElementById('mcFound')) document.getElementById('mcFound').textContent=`${mcFound} / 8`; }
function buildMCGrid(){
    const emojis = ['🍎','🍌','🍇','🍓','🍑','🍒','🍍','🥥'];
    mcValues = shuffleArray([...emojis, ...emojis]);
    const grid = document.getElementById('mcGrid'); if(!grid) return; grid.innerHTML='';
    mcValues.forEach((val,idx)=>{
        const card = document.createElement('div'); card.className='memory-card'; card.dataset.index=idx; card.textContent='?';
        card.onclick = ()=> mcFlip(card, val);
        grid.appendChild(card);
    })
}
function mcFlip(card, val){ if (mcLock || card.classList.contains('matched') || card.classList.contains('flipped')) return; card.classList.add('flipped'); card.textContent=val;
    if (!mcFirst){ mcFirst = {card, val}; return; }
    mcMoves++; updateMCStats(); mcLock=true;
    if (mcFirst.val === val){ mcFirst.card.classList.add('matched'); card.classList.add('matched'); mcFound++; updateMCStats(); mcFirst=null; mcLock=false; if (mcFound===8){ showMessage('Hepsi bulundu!', 'correct', 1500); } }
    else { setTimeout(()=>{ mcFirst.card.classList.remove('flipped'); mcFirst.card.textContent='?'; card.classList.remove('flipped'); card.textContent='?'; mcFirst=null; mcLock=false; }, 700); }
}

// Minesweeper
let msGrid=[], msMines=10, msLevel=1, msGameOver=false;
function resetMinesweeper(){ msLevel=1; msMines=10; if(document.getElementById('msLevel')) document.getElementById('msLevel').textContent=msLevel; if(document.getElementById('msMines')) document.getElementById('msMines').textContent=msMines; buildMSGrid(); }
function startMinesweeper(){ resetMinesweeper(); }
function buildMSGrid(){
    const gridEl = document.getElementById('msGrid'); if(!gridEl) return; gridEl.innerHTML=''; msGameOver=false;
    msGrid = Array.from({length:8}, ()=> Array.from({length:8}, ()=>({mine:false,open:false,flag:false,count:0})));
    let placed=0; while(placed<msMines){ const r=Math.floor(Math.random()*8), c=Math.floor(Math.random()*8); if(!msGrid[r][c].mine){ msGrid[r][c].mine=true; placed++; }}
    const dirs=[-1,0,1];
    for(let r=0;r<8;r++) for(let c=0;c<8;c++) if(!msGrid[r][c].mine){ let cnt=0; for(let dr of dirs) for(let dc of dirs){ if(dr===0&&dc===0) continue; const nr=r+dr,nc=c+dc; if(nr>=0&&nr<8&&nc>=0&&nc<8&&msGrid[nr][nc].mine) cnt++; } msGrid[r][c].count=cnt; }
    for(let r=0;r<8;r++) for(let c=0;c<8;c++){ const cell=document.createElement('div'); cell.className='mine-cell'; cell.dataset.r=r; cell.dataset.c=c; cell.oncontextmenu=(e)=>{e.preventDefault(); msFlag(r,c,cell);} ; cell.onclick=()=> msOpen(r,c,cell); gridEl.appendChild(cell); }
}
function msOpen(r,c,el){ if(msGameOver) return; const cell=msGrid[r][c]; if(cell.open||cell.flag) return; cell.open=true; el.classList.add('open'); if(cell.mine){ el.textContent='💣'; showMessage('Mayın! Oyun bitti.', 'incorrect', 2000); msGameOver=true; return; } if(cell.count>0){ el.textContent=cell.count; } else { const dirs=[-1,0,1]; for(let dr of dirs) for(let dc of dirs){ if(dr===0&&dc===0) continue; const nr=r+dr,nc=c+dc; if(nr>=0&&nr<8&&nc>=0&&nc<8) msOpen(nr,nc, document.querySelector(`.mine-cell[data-r="${nr}"][data-c="${nc}"]`)); } }
}
function msFlag(r,c,el){ const cell=msGrid[r][c]; if(cell.open) return; cell.flag=!cell.flag; el.classList.toggle('flag', cell.flag); el.textContent = cell.flag ? '🚩' : ''; }

// Pattern Memory state & functions
let pmLevel=1, pmPattern=[];
function resetPatternMemory(){ pmLevel=1; pmPattern=[]; if(document.getElementById('pmLevel')) document.getElementById('pmLevel').textContent=pmLevel; renderPMGrid(); }
function startPatternMemory(){ resetPatternMemory(); generatePM(); }
function renderPMGrid(){ const g=document.getElementById('pmGrid'); if(!g) return; g.innerHTML=''; for(let i=0;i<9;i++){ const d=document.createElement('div'); d.className='pattern-cell'; d.dataset.i=i; d.onclick=()=> pmToggle(i,d); g.appendChild(d);} }
function generatePM(){ pmPattern = []; const count = Math.min(3+pmLevel, 7); const pool=shuffleArray([...Array(9).keys()]); for(let i=0;i<count;i++) pmPattern.push(pool[i]); pmShow(); }
function pmShow(){ const g=document.getElementById('pmGrid'); pmPattern.forEach(i=>{ const d=g.children[i]; d.classList.add('active'); setTimeout(()=>d.classList.remove('active'), 600); }); }
function pmToggle(i,el){ el.classList.toggle('active'); }
function startPatternCheck(){ const g=document.getElementById('pmGrid'); if(!g) return; const chosen=[]; for(let i=0;i<9;i++){ if(g.children[i].classList.contains('active')) chosen.push(i); }
    chosen.sort((a,b)=>a-b); const target=[...pmPattern].sort((a,b)=>a-b);
    if (JSON.stringify(chosen)===JSON.stringify(target)){ showMessage('Doğru desen!', 'correct', 1000); pmLevel++; if(document.getElementById('pmLevel')) document.getElementById('pmLevel').textContent=pmLevel; generatePM(); }
    else { showMessage('Yanlış desen!', 'incorrect', 1200); resetPatternMemory(); }
}



// Typing Test
let ttTime = 30, ttTimer = null, ttWordsList = [], ttIndex = 0, ttCorrect = 0;

function resetTypingTest() {
    ttTime = 30;
    ttIndex = 0;
    ttCorrect = 0;
    
    if (document.getElementById('ttTime')) {
        document.getElementById('ttTime').textContent = ttTime;
    }
    if (document.getElementById('ttWpm')) {
        document.getElementById('ttWpm').textContent = '0';
    }
    
    ttWordsList = shuffleArray(['elma','armut','muz','masa','lamba','kalem','kupa','taş','renk','mavi','sarı','mor','pembe','beyaz','siyah','gri','cam','tahta','kum','su','hava','yer','gün','ay','yıl']);
    
    const wordsEl = document.getElementById('ttWords');
    if (wordsEl) {
        wordsEl.innerHTML = '';
        ttWordsList.slice(0, 40).forEach((w, i) => {
            const s = document.createElement('span');
            s.textContent = w + (i < 39 ? ' ' : '');
            if (i === 0) s.classList.add('current');
            wordsEl.appendChild(s);
        });
    }
    
    const input = document.getElementById('ttInput');
    if (input) {
        input.value = '';
        input.disabled = true;
        input.onkeydown = (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                ttSubmit();
            }
        };
    }
}

function startTypingTest() {
    resetTypingTest();
    const input = document.getElementById('ttInput');
    if (!input) return;
    
    input.disabled = false;
    input.focus();
    
    ttTimer = setInterval(() => {
        ttTime--;
        if (document.getElementById('ttTime')) {
            document.getElementById('ttTime').textContent = ttTime;
        }
        
        if (ttTime <= 0) {
            clearInterval(ttTimer);
            input.disabled = true;
            const wpm = ttCorrect * 2;
            if (document.getElementById('ttWpm')) {
                document.getElementById('ttWpm').textContent = String(wpm);
            }
            showMessage(`Süre bitti! WPM: ${wpm}`, 'info', 2000);
        }
    }, 1000);
}

function ttSubmit() {
    const input = document.getElementById('ttInput');
    if (!input) return;
    
    const word = input.value.trim().toLowerCase();
    const spans = document.querySelectorAll('#ttWords span');
    const target = spans[ttIndex];
    
    if (!target) return;
    
    if (word === target.textContent.trim()) {
        ttCorrect++;
        target.classList.remove('current');
        if (spans[ttIndex + 1]) {
            spans[ttIndex + 1].classList.add('current');
        }
    }
    
    input.value = '';
    ttIndex++;
    
    if (document.getElementById('ttWpm')) {
        document.getElementById('ttWpm').textContent = String(ttCorrect * 2);
    }
}



function initPatternMemory() {
    modalTitle.textContent = 'Desen Hafızası';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Seviye</div><div class="stat-value" id="pmLevel">1</div></div>
            </div>
            <div class="pattern-grid" id="pmGrid"></div>
            <div class="game-controls">
                <button class="btn" onclick="startPatternMemory()">Başla</button>
                <button class="btn" onclick="startPatternCheck()">Kontrol Et</button>
                <button class="btn btn-secondary" onclick="resetPatternMemory()">Yeniden Başla</button>
            </div>
            <div style="margin-top:10px; color:#666; font-size:0.95rem;">Desenleri işaretle ve sonra Kontrol Et'e tıkla.</div>
        </div>
    `;
    resetPatternMemory();
}



function initTypingSpeed() {
    modalTitle.textContent = 'Yazma Hızı Testi';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item"><div class="stat-label">Süre</div><div class="stat-value" id="ttTime">30</div></div>
                <div class="stat-item"><div class="stat-label">WPM</div><div class="stat-value" id="ttWpm">0</div></div>
            </div>
            <div class="game-area" style="flex-direction: column; gap: 12px;">
                <div class="typing-box"><div class="words" id="ttWords"></div></div>
                <input id="ttInput" type="text" placeholder="Yazmaya başla" style="font-size:1.1rem; padding:10px; border:2px solid #667eea; border-radius:10px; width:100%; max-width:480px;">
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startTypingTest()">Başla</button>
                <button class="btn btn-secondary" onclick="resetTypingTest()">Yeniden Başla</button>
            </div>
        </div>
    `;
    resetTypingTest();
}

// 15. Aritmetik Dehası Oyunu
function initMathGenius() {
    modalTitle.textContent = 'Aritmetik Dehası';
    modalBody.innerHTML = `
        <div class="game-container">
            <div class="game-stats">
                <div class="stat-item">
                    <div class="stat-label">Süre</div>
                    <div class="stat-value" id="mathTime">30</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Skor</div>
                    <div class="stat-value" id="mathScore">0</div>
                </div>
            </div>
            <div class="game-area">
                <div style="font-size: 2rem; margin: 20px;" id="mathQuestion">?</div>
                <input type="number" id="mathAnswer" placeholder="Cevabınızı yazın" style="font-size: 1.5rem; padding: 10px; text-align: center; width: 200px; border: 2px solid #667eea; border-radius: 10px;">
                <button class="btn" onclick="checkMathAnswer()" style="margin-top: 10px;">Kontrol Et</button>
            </div>
            <div class="game-controls">
                <button class="btn" onclick="startMathGenius()">Başla</button>
                <button class="btn btn-secondary" onclick="resetMathGenius()">Yeniden Başla</button>
            </div>
        </div>
    `;
    
    resetMathGenius();
}

let mathScore = 0;
let mathTime = 30;
let mathTimer = null;
let currentAnswer = 0;

function resetMathGenius() {
    mathScore = 0;
    mathTime = 30;
    document.getElementById('mathScore').textContent = mathScore;
    document.getElementById('mathTime').textContent = mathTime;
    document.getElementById('mathQuestion').textContent = '?';
    document.getElementById('mathAnswer').value = '';
    if (mathTimer) clearInterval(mathTimer);
}

function startMathGenius() {
    resetMathGenius();
    generateMathQuestion();
    mathTimer = setInterval(() => {
        mathTime--;
        document.getElementById('mathTime').textContent = mathTime;
        if (mathTime <= 0) {
            clearInterval(mathTimer);
            showMessage(`Süre doldu! Skorun: ${mathScore}`, 'incorrect', 3000);
        }
    }, 1000);
}

function generateMathQuestion() {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operators = ['+', '-', '*'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    let question = '';
    switch(operator) {
        case '+':
            question = `${num1} + ${num2}`;
            currentAnswer = num1 + num2;
            break;
        case '-':
            question = `${num1} - ${num2}`;
            currentAnswer = num1 - num2;
            break;
        case '*':
            question = `${num1} × ${num2}`;
            currentAnswer = num1 * num2;
            break;
    }
    
    document.getElementById('mathQuestion').textContent = question;
    document.getElementById('mathAnswer').value = '';
    document.getElementById('mathAnswer').focus();
}

function checkMathAnswer() {
    if (mathTime <= 0) return;
    
    const userAnswer = parseInt(document.getElementById('mathAnswer').value);
    
    if (userAnswer === currentAnswer) {
        mathScore++;
        document.getElementById('mathScore').textContent = mathScore;
        showMessage('Doğru!', 'correct', 1000);
        generateMathQuestion();
    } else {
        showMessage(`Yanlış! Cevap: ${currentAnswer}`, 'incorrect', 1500);
        generateMathQuestion();
    }
}

// Enter tuşu ile cevap verme
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('mathAnswer')) {
        checkMathAnswer();
    }
});


