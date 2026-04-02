/**
 * FOOTBALL SPY - لعبة تخمين الجاسوس في عالم كرة القدم
 * الإصدار 3.0 - التصحيح النهائي
 */

// ========== قائمة أسئلة المزاد ==========
const auctionQuestions = [
    "تقدر تقول كام لاعب لعب في ريال مدريد من سنة 2000 لـ 2026؟",
    "تقدر تقول كام لاعب حالي في ريال مدريد (تشكيلة 2026)؟",
    "تقدر تقول كام لاعب أفريقي لعب في ريال مدريد عبر التاريخ؟",
    "تقدر تقول كام لاعب كسب كأس العالم والكرة الذهبية بنفس السنة؟",
    "تقدر تقول كام لاعب كسب دوري أبطال أوروبا 3 مرات أو أكثر؟",
    "تقدر تقول كام لاعب لعب في برشلونة وريال مدريد معًا؟",
    "تقدر تقول كام لاعب مصري لعب في الدوريات الأوروبية الكبرى؟",
    "تقدر تقول كام لاعب اعتزل وهو عنده 40 سنة أو أكثر؟",
    "تقدر تقول كام لاعب سجل أكثر من 50 هدفًا في دوري أبطال أوروبا؟",
    "تقدر تقول كام لاعب لعب في 4 كؤوس عالم على الأقل؟",
    "تقدر تقول كام لاعب حالي سجل 500 هدف أو أكثر؟",
    "تقدر تقول كام لاعب معتزل كسب الكرة الذهبية؟",
    "تقدر تقول كام لاعب برازيلي لعب في الدوري الإنجليزي؟",
    "تقدر تقول كام لاعب أرجنتيني لعب في الدوري السعودي؟",
    "تقدر تقول كام لاعب لعب في مانشستر يونايتد وليفربول معًا؟",
    "تقدر تقول كام لاعب كسب الدوري الإنجليزي 5 مرات أو أكثر؟",
    "تقدر تقول كام لاعب كسب الليغا والدوري الإنجليزي معًا؟",
    "تقدر تقول كام لاعب كسب الحذاء الذهبي الأوروبي مرتين؟",
    "تقدر تقول كام لاعب لعب في ميلان وإنتر معًا؟",
    "تقدر تقول كام لاعب قاد فريقه لكأس العالم كقائد؟",
    "تقدر تقول كام لاعب عربي لعب في ريال مدريد؟",
    "تقدر تقول كام لاعب عربي لعب في برشلونة؟",
    "تقدر تقول كام لاعب سجل هاتريك في الكلاسيكو؟",
    "تقدر تقول كام لاعب سجل في نهائي دوري الأبطال؟",
    "تقدر تقول كام حارس مرمى كسب جائزة أفضل حارس في العالم؟"
];

// ========== قائمة لاعبي كرة القدم ==========
const footballPlayersList = [
    "ليونيل ميسي", "كريستيانو رونالدو", "نيمار جونيور", "كيليان مبابي", "إيرلينغ هالاند",
    "محمد صلاح", "كريم بنزيما", "لوكا مودريتش", "كيفين دي بروين", "فينيسيوس جونيور",
    "روبرت ليفاندوفسكي", "أنطوان غريزمان", "فيرجيل فان دايك", "جود بيلينغهام", "هاري كين",
    "ساديو ماني", "رياض محرز", "نغولو كانتي", "جوردان هندرسون", "روبن نيفيز",
    "كاليدو كوليبالي", "ألكسندر ميتروفيتش", "لويس سواريز", "سيرجيو بوسكيتس", "جوردي ألبا",
    "أوليفييه جيرو", "واين روني", "ديفيد بيكهام", "ستيفن جيرارد", "فرانك لامبارد",
    "أندريا بيرلو", "كاكا", "زين الدين زيدان", "توماس مولر", "مانويل نوير",
    "توني كروس", "لوتارو مارتينيز", "فيل فودين", "بوكايو ساكا", "مارتين أوديغارد"
];

// ========== حالة اللعبة ==========
let gameState = {
    currentMode: null,
    players: [],
    spies: [],
    spyCount: 1,
    currentPlayerIndex: 0,
    roundScores: {},
    totalScores: {},
    spySecretPlayer: null,
    allPlayersList: footballPlayersList,
    currentAccusations: {},
    spyGuessResult: null,
    timer: null,
    timeLeft: 30,
    selectedTimerDuration: 30,
    readyTimeLeft: 3,
    isPaused: false,
    currentBid: null,
    currentWinner: null,
    questionPairs: [],
    currentQuestionIndex: 0,
    currentSecretCode: null,
    player1: '',
    player2: '',
    player1SecretPlayer: '',
    player2SecretPlayer: '',
    current1v1Step: 0,
    winner1v1: null
};

// ========== دوال مساعدة ==========
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) targetScreen.classList.add('active');
}

function showPopup(message, onClose = null) {
    const popup = document.getElementById('popupOverlay');
    const popupMessage = document.getElementById('popupMessage');
    popupMessage.textContent = message;
    popup.classList.add('active');
    const closeBtn = document.getElementById('popupCloseBtn');
    const newCloseBtn = closeBtn.cloneNode(true);
    closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
    newCloseBtn.addEventListener('click', () => {
        popup.classList.remove('active');
        if (onClose) onClose();
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========== حساب الحد الأقصى للجواسيس ==========
function getMaxSpies() {
    const count = gameState.players.length;
    if (count <= 4) return 1;
    if (count <= 7) return 2;
    return 3;
}

function validateSpiesCount() {
    const maxSpies = getMaxSpies();
    if (gameState.spyCount > maxSpies) {
        gameState.spyCount = maxSpies;
        document.getElementById('spiesCount').textContent = gameState.spyCount;
    }
    const hint = document.getElementById('spiesHint');
    const playersCount = gameState.players.length;
    if (playersCount <= 4) hint.textContent = `⚠️ مع ${playersCount} لاعبين، يمكنك اختيار جاسوس واحد فقط`;
    else if (playersCount <= 7) hint.textContent = `يمكنك اختيار من 1 إلى 2 جاسوس`;
    else hint.textContent = `يمكنك اختيار من 1 إلى 3 جاسوس`;
    document.getElementById('incrementSpies').disabled = gameState.spyCount >= maxSpies;
    document.getElementById('decrementSpies').disabled = gameState.spyCount <= 1;
}

// ========== إدارة اللاعبين ==========
function renderPlayersList() {
    const container = document.getElementById('playersList');
    container.innerHTML = '';
    if (gameState.players.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-users"></i><p>أضف لاعبين للبدء</p></div>';
        return;
    }
    gameState.players.forEach((player, index) => {
        const playerDiv = document.createElement('div');
        playerDiv.className = 'player-item';
        playerDiv.innerHTML = `<span class="player-name">${escapeHtml(player)}</span><button class="remove-player" data-index="${index}"><i class="fas fa-times"></i></button>`;
        container.appendChild(playerDiv);
    });
    document.querySelectorAll('.remove-player').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.dataset.index);
            gameState.players.splice(index, 1);
            renderPlayersList();
            validateSpiesCount();
            document.getElementById('nextToGameBtn').disabled = gameState.players.length < 3;
            if (gameState.players.length >= 3 && gameState.currentMode === 'guess') {
                document.getElementById('spiesConfig').style.display = 'block';
            } else {
                document.getElementById('spiesConfig').style.display = 'none';
            }
        });
    });
}

function addPlayer() {
    const input = document.getElementById('newPlayerName');
    const name = input.value.trim();
    if (name && gameState.players.length < 12) {
        if (!gameState.players.includes(name)) {
            gameState.players.push(name);
            renderPlayersList();
            input.value = '';
            validateSpiesCount();
            document.getElementById('nextToGameBtn').disabled = gameState.players.length < 3;
            if (gameState.players.length >= 3 && gameState.currentMode === 'guess') {
                document.getElementById('spiesConfig').style.display = 'block';
            }
        } else {
            showPopup('هذا الاسم موجود بالفعل!');
        }
    }
}

// ========== إنشاء أزواج الأسئلة العشوائية ==========
function generateQuestionPairs() {
    const players = [...gameState.players];
    if (players.length < 2) return;
    const shuffledAsk = [...players];
    const shuffledTarget = [...players];
    for (let i = shuffledAsk.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledAsk[i], shuffledAsk[j]] = [shuffledAsk[j], shuffledAsk[i]];
    }
    for (let i = shuffledTarget.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledTarget[i], shuffledTarget[j]] = [shuffledTarget[j], shuffledTarget[i]];
    }
    gameState.questionPairs = [];
    const usedTargets = new Set();
    for (let i = 0; i < shuffledAsk.length; i++) {
        const asker = shuffledAsk[i];
        let target = null;
        for (let j = 0; j < shuffledTarget.length; j++) {
            const candidate = shuffledTarget[j];
            if (!usedTargets.has(candidate) && candidate !== asker) {
                target = candidate;
                break;
            }
        }
        if (!target) {
            for (let j = 0; j < shuffledTarget.length; j++) {
                const candidate = shuffledTarget[j];
                if (candidate !== asker) {
                    target = candidate;
                    break;
                }
            }
        }
        if (target) {
            usedTargets.add(target);
            gameState.questionPairs.push({ asker, target });
        }
    }
}

// ========== طور تخمين اللاعب ==========
function initGuessMode() {
    const randomIndex = Math.floor(Math.random() * gameState.allPlayersList.length);
    gameState.spySecretPlayer = gameState.allPlayersList[randomIndex];
    const shuffledPlayers = [...gameState.players];
    for (let i = shuffledPlayers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledPlayers[i], shuffledPlayers[j]] = [shuffledPlayers[j], shuffledPlayers[i]];
    }
    gameState.spies = shuffledPlayers.slice(0, gameState.spyCount);
    gameState.roundScores = {};
    gameState.players.forEach(p => gameState.roundScores[p] = 0);
    gameState.currentPlayerIndex = 0;
    gameState.currentQuestionIndex = 0;
    startCodeDistribution();
}

function startCodeDistribution() {
    gameState.currentPlayerIndex = 0;
    showNextCode();
}

function showNextCode() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        generateQuestionPairs();
        startQuestionPhase();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('codePlayerName').textContent = currentPlayer;
    document.getElementById('secretCodeDisplay').textContent = secretCode;
    document.getElementById('secretCodeInput').value = '';
    document.getElementById('playerCounter').textContent = `اللاعب ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    showScreen('codeScreen');
    document.getElementById('confirmCodeBtn').onclick = () => {
        const enteredCode = document.getElementById('secretCodeInput').value;
        if (enteredCode === secretCode) {
            const isSpy = gameState.spies.includes(currentPlayer);
            let message = '';
            if (isSpy) {
                if (gameState.spies.length === 1) {
                    message = `🕵️ أنت الجاسوس!\n\nعليك اكتشاف اللاعب السري من خلال الأسئلة فقط`;
                } else {
                    const otherSpies = gameState.spies.filter(s => s !== currentPlayer);
                    message = `🕵️ أنت جاسوس مع:\n${otherSpies.join('، ')}\n\nعليك اكتشاف اللاعب السري من خلال الأسئلة فقط`;
                }
            } else {
                message = `✅ أنت لست جاسوساً\n\nاللاعب السري الذي يحاول الجاسوس اكتشافه هو:\n🏆 ${gameState.spySecretPlayer}`;
            }
            showPopup(message, () => {
                gameState.currentPlayerIndex++;
                showNextCode();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function startQuestionPhase() {
    gameState.currentQuestionIndex = 0;
    showNextQuestion();
}

function showNextQuestion() {
    if (gameState.currentQuestionIndex >= gameState.questionPairs.length) {
        startExtraQuestionPhase();
        return;
    }
    const question = gameState.questionPairs[gameState.currentQuestionIndex];
    document.getElementById('questionPlayerName').textContent = question.asker;
    document.getElementById('questionTargetInfo').innerHTML = `<i class="fas fa-arrow-left"></i> يسأل ${question.target}`;
    document.getElementById('questionProgress').textContent = `السؤال ${gameState.currentQuestionIndex + 1} من ${gameState.questionPairs.length}`;
    showScreen('questionScreen');
    document.getElementById('nextQuestionBtn').onclick = () => {
        gameState.currentQuestionIndex++;
        showNextQuestion();
    };
}

function startExtraQuestionPhase() {
    gameState.currentPlayerIndex = 0;
    showExtraQuestionForPlayer();
}

function showExtraQuestionForPlayer() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        startAccusationPhase();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    document.getElementById('extraPlayerName').textContent = currentPlayer;
    document.getElementById('extraProgress').textContent = `اللاعب ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    const extraList = document.getElementById('extraPlayersList');
    extraList.innerHTML = '';
    gameState.players.forEach(player => {
        if (player !== currentPlayer) {
            const btn = document.createElement('button');
            btn.className = 'extra-player-btn';
            btn.innerHTML = `<i class="fas fa-question"></i> ${escapeHtml(player)}`;
            btn.onclick = () => {
                gameState.currentPlayerIndex++;
                showExtraQuestionForPlayer();
            };
            extraList.appendChild(btn);
        }
    });
    document.getElementById('skipExtraBtn').onclick = () => {
        gameState.currentPlayerIndex++;
        showExtraQuestionForPlayer();
    };
    showScreen('extraQuestionScreen');
}

// ========== مرحلة التصويت (التخمين على الجاسوس) ==========
function startAccusationPhase() {
    gameState.currentPlayerIndex = 0;
    gameState.currentAccusations = {};
    showNextAccusation();
}

function showNextAccusation() {
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        startRevealSpyTimer();
        return;
    }
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    document.getElementById('accusePlayerName').textContent = currentPlayer;
    document.getElementById('accuseProgress').textContent = `التصويت ${gameState.currentPlayerIndex + 1} من ${gameState.players.length}`;
    const accuseList = document.getElementById('accuseList');
    accuseList.innerHTML = '';
    const otherPlayers = gameState.players.filter(player => player !== currentPlayer);
    otherPlayers.forEach(player => {
        const btn = document.createElement('button');
        btn.className = 'accuse-btn';
        btn.innerHTML = `<i class="fas fa-user-secret"></i> ${escapeHtml(player)}`;
        btn.onclick = () => {
            gameState.currentAccusations[currentPlayer] = player;
            gameState.currentPlayerIndex++;
            showNextAccusation();
        };
        accuseList.appendChild(btn);
    });
    showScreen('accuseScreen');
}

// ========== عداد 5 ثواني وكشف الجاسوس ==========
function startRevealSpyTimer() {
    let timeLeft = 5;
    document.getElementById('revealTimerDisplay').textContent = timeLeft;
    showScreen('revealSpyTimerScreen');
    const timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('revealTimerDisplay').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showRevealSpy();
        }
    }, 1000);
}

function showRevealSpy() {
    const spyNames = gameState.spies.join('، ');
    document.getElementById('spyNameDisplay').textContent = spyNames;
    showScreen('revealSpyScreen');
    document.getElementById('nextToGuessBtn').onclick = () => {
        startSpyGuessPhase();
    };
}

// ========== الجاسوس يخمن لاعب كرة القدم ==========
function startSpyGuessPhase() {
    const spyGuessList = document.getElementById('spyGuessList');
    spyGuessList.innerHTML = '';
    
    // نسخة من قائمة اللاعبين
    let options = [...gameState.allPlayersList];
    
    // إزالة أي عناصر مكررة
    options = [...new Set(options)];
    
    // التأكد من أن اللاعب السري موجود في الخيارات
    if (!options.includes(gameState.spySecretPlayer)) {
        options.push(gameState.spySecretPlayer);
    }
    
    // خلط القائمة
    for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
    }
    
    // أخذ أول 10 عناصر
    let selectedOptions = options.slice(0, 10);
    
    // التحقق النهائي: هل اللاعب السري موجود في selectedOptions؟
    if (!selectedOptions.includes(gameState.spySecretPlayer)) {
        // إذا لم يكن موجوداً، استبدل أول عنصر باللاعب السري
        selectedOptions[0] = gameState.spySecretPlayer;
        // إعادة خلط الـ 10 عناصر
        for (let i = selectedOptions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [selectedOptions[i], selectedOptions[j]] = [selectedOptions[j], selectedOptions[i]];
        }
    }
    
    // عرض الخيارات للجاسوس
    selectedOptions.forEach(playerName => {
        const btn = document.createElement('button');
        btn.className = 'spy-guess-btn';
        btn.innerHTML = `<i class="fas fa-futbol"></i> ${escapeHtml(playerName)}`;
        btn.onclick = () => {
            gameState.spyGuessResult = playerName;
            calculateGuessModeResults();
        };
        spyGuessList.appendChild(btn);
    });
    
    showScreen('spyGuessScreen');
}

function calculateGuessModeResults() {
    const spyCorrect = (gameState.spyGuessResult === gameState.spySecretPlayer);
    
    // نقاط الجاسوس
    gameState.spies.forEach(spy => {
        if (spyCorrect) {
            gameState.roundScores[spy] += 2;
        }
    });
    
    // نقاط باقي اللاعبين
    gameState.players.forEach(player => {
        if (!gameState.spies.includes(player)) {
            const accused = gameState.currentAccusations[player];
            if (gameState.spies.includes(accused)) {
                gameState.roundScores[player] += 1;
            }
        }
    });
    
    // تحديث المجموع الكلي
    gameState.players.forEach(player => {
        if (!gameState.totalScores[player]) gameState.totalScores[player] = 0;
        gameState.totalScores[player] += gameState.roundScores[player];
    });
    
    showResults();
}

// ========== طور المزاد ==========
function initAuctionMode() {
    gameState.roundScores = {};
    gameState.players.forEach(p => gameState.roundScores[p] = 0);
    const randomQuestion = auctionQuestions[Math.floor(Math.random() * auctionQuestions.length)];
    document.getElementById('auctionQuestion').textContent = randomQuestion;
    const winnerSelect = document.getElementById('winnerSelect');
    winnerSelect.innerHTML = '';
    gameState.players.forEach(player => {
        const option = document.createElement('option');
        option.value = player;
        option.textContent = player;
        winnerSelect.appendChild(option);
    });
    document.getElementById('bidNumber').value = '';
    document.getElementById('verificationPanel').style.display = 'none';
    document.getElementById('bidderCard').style.display = 'block';
    document.getElementById('readyTimerCard').style.display = 'none';
    document.getElementById('mainTimerCard').style.display = 'none';
    gameState.selectedTimerDuration = 30;
    showScreen('auctionScreen');
    
    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.time == 30) btn.classList.add('active');
        btn.onclick = () => {
            document.querySelectorAll('.timer-preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            gameState.selectedTimerDuration = parseInt(btn.dataset.time);
            document.getElementById('customTimerInput').value = '';
        };
    });
    document.getElementById('customTimerInput').oninput = (e) => {
        const val = parseInt(e.target.value);
        if (val >= 5 && val <= 120) {
            document.querySelectorAll('.timer-preset-btn').forEach(b => b.classList.remove('active'));
            gameState.selectedTimerDuration = val;
        }
    };
    
    document.getElementById('startAuctionBtn').onclick = () => {
        const winner = document.getElementById('winnerSelect').value;
        const bidNumber = parseInt(document.getElementById('bidNumber').value);
        if (!winner || isNaN(bidNumber)) {
            showPopup('الرجاء اختيار الفائز وإدخال الرقم');
            return;
        }
        gameState.currentWinner = winner;
        gameState.currentBid = bidNumber;
        document.getElementById('bidderCard').style.display = 'none';
        startReadyTimer();
    };
}

function startReadyTimer() {
    gameState.readyTimeLeft = 3;
    document.getElementById('readyTimerDisplay').textContent = gameState.readyTimeLeft;
    document.getElementById('readyTimerCard').style.display = 'block';
    const readyInterval = setInterval(() => {
        gameState.readyTimeLeft--;
        document.getElementById('readyTimerDisplay').textContent = gameState.readyTimeLeft;
        if (gameState.readyTimeLeft <= 0) {
            clearInterval(readyInterval);
            document.getElementById('readyTimerCard').style.display = 'none';
            startMainTimer();
        }
    }, 1000);
}

function startMainTimer() {
    gameState.timeLeft = gameState.selectedTimerDuration;
    gameState.isPaused = false;
    updateTimerDisplay();
    document.getElementById('mainTimerCard').style.display = 'block';
    if (gameState.timer) clearInterval(gameState.timer);
    gameState.timer = setInterval(() => {
        if (!gameState.isPaused && gameState.timeLeft > 0) {
            gameState.timeLeft--;
            updateTimerDisplay();
            if (gameState.timeLeft === 0) {
                clearInterval(gameState.timer);
                showVerification();
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    document.getElementById('countdownTimer').textContent = gameState.timeLeft;
    if (gameState.timeLeft <= 10) {
        document.getElementById('countdownTimer').style.color = '#ef4444';
        document.getElementById('countdownTimer').style.animation = 'shake 0.5s infinite';
    } else {
        document.getElementById('countdownTimer').style.color = '#3b82f6';
        document.getElementById('countdownTimer').style.animation = 'none';
    }
}

function showVerification() {
    clearInterval(gameState.timer);
    document.getElementById('mainTimerCard').style.display = 'none';
    document.getElementById('verificationText').textContent = `هل اللاعب ${gameState.currentWinner} حصل على ${gameState.currentBid} بشكل صحيح؟`;
    document.getElementById('verificationPanel').style.display = 'block';
    document.getElementById('verifyYesBtn').onclick = () => calculateAuctionPoints(true);
    document.getElementById('verifyNoBtn').onclick = () => calculateAuctionPoints(false);
}

function calculateAuctionPoints(isCorrect) {
    if (isCorrect) {
        let points = 0;
        if (gameState.currentBid >= 1 && gameState.currentBid <= 9) points = 1;
        else if (gameState.currentBid >= 10 && gameState.currentBid <= 19) points = 3;
        else if (gameState.currentBid >= 20 && gameState.currentBid <= 29) points = 4;
        else if (gameState.currentBid >= 30 && gameState.currentBid <= 39) points = 5;
        else if (gameState.currentBid >= 40 && gameState.currentBid <= 49) points = 6;
        else points = 7;
        gameState.roundScores[gameState.currentWinner] += points;
        showPopup(`✅ صحيح! ${gameState.currentWinner} حصل على ${points} نقاط`);
    } else {
        gameState.players.forEach(player => {
            if (player !== gameState.currentWinner) {
                gameState.roundScores[player] += 1;
            }
        });
        showPopup(`❌ خطأ! بقية اللاعبين حصلوا على نقطة لكل منهم`);
    }
    gameState.players.forEach(player => {
        if (!gameState.totalScores[player]) gameState.totalScores[player] = 0;
        gameState.totalScores[player] += gameState.roundScores[player];
    });
    setTimeout(() => showResults(), 1500);
}

// ========== طور 1VS1 ==========
function init1v1Mode() {
    const shuffledPlayers = [...gameState.allPlayersList];
    for (let i = shuffledPlayers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledPlayers[i], shuffledPlayers[j]] = [shuffledPlayers[j], shuffledPlayers[i]];
    }
    gameState.player1SecretPlayer = shuffledPlayers[0];
    gameState.player2SecretPlayer = shuffledPlayers[1];
    while (gameState.player1SecretPlayer === gameState.player2SecretPlayer) {
        gameState.player2SecretPlayer = shuffledPlayers[2];
    }
    gameState.current1v1Step = 0;
    start1v1CodePhase();
}

function start1v1CodePhase() {
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('code1v1PlayerName').textContent = gameState.player1;
    document.getElementById('secretCode1v1Display').textContent = secretCode;
    document.getElementById('secretCode1v1Input').value = '';
    showScreen('code1v1Screen');
    document.getElementById('confirmCode1v1Btn').onclick = () => {
        const enteredCode = document.getElementById('secretCode1v1Input').value;
        if (enteredCode === secretCode) {
            showPopup(`✅ مرحباً ${gameState.player1}!\n\nستظهر لك الآن لاعب كرة القدم الخاص بخصمك`, () => {
                gameState.current1v1Step = 1;
                showPlayer1Secret();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function showPlayer1Secret() {
    document.getElementById('revealPlayerName').textContent = gameState.player1;
    document.getElementById('playerCardLabel').textContent = 'ده لاعب كرة القدم الخاص ب';
    document.getElementById('playerCardName').textContent = gameState.player1SecretPlayer;
    showScreen('showPlayer1v1Screen');
    document.getElementById('nextToSecondPlayerBtn').onclick = () => {
        gameState.current1v1Step = 2;
        startSecondPlayerCodePhase();
    };
}

function startSecondPlayerCodePhase() {
    const secretCode = Math.floor(10 + Math.random() * 90).toString();
    gameState.currentSecretCode = secretCode;
    document.getElementById('code1v1PlayerName').textContent = gameState.player2;
    document.getElementById('secretCode1v1Display').textContent = secretCode;
    document.getElementById('secretCode1v1Input').value = '';
    showScreen('code1v1Screen');
    document.getElementById('confirmCode1v1Btn').onclick = () => {
        const enteredCode = document.getElementById('secretCode1v1Input').value;
        if (enteredCode === secretCode) {
            showPopup(`✅ مرحباً ${gameState.player2}!\n\nستظهر لك الآن لاعب كرة القدم الخاص بخصمك`, () => {
                gameState.current1v1Step = 3;
                showPlayer2Secret();
            });
        } else {
            showPopup('❌ الكود غير صحيح! حاول مرة أخرى');
        }
    };
}

function showPlayer2Secret() {
    document.getElementById('revealPlayerName').textContent = gameState.player2;
    document.getElementById('playerCardLabel').textContent = 'ده لاعب كرة القدم الخاص ب';
    document.getElementById('playerCardName').textContent = gameState.player2SecretPlayer;
    showScreen('showPlayer1v1Screen');
    document.getElementById('nextToSecondPlayerBtn').onclick = () => {
        startFinalGuessPhase();
    };
}

function startFinalGuessPhase() {
    const finalGuessOptions = document.getElementById('finalGuessOptions');
    finalGuessOptions.innerHTML = '';
    const btn1 = document.createElement('button');
    btn1.className = 'final-guess-btn';
    btn1.innerHTML = `<i class="fas fa-user"></i> ${escapeHtml(gameState.player1)}`;
    btn1.onclick = () => { gameState.winner1v1 = gameState.player1; calculate1v1Result(); };
    const btn2 = document.createElement('button');
    btn2.className = 'final-guess-btn';
    btn2.innerHTML = `<i class="fas fa-user"></i> ${escapeHtml(gameState.player2)}`;
    btn2.onclick = () => { gameState.winner1v1 = gameState.player2; calculate1v1Result(); };
    finalGuessOptions.appendChild(btn1);
    finalGuessOptions.appendChild(btn2);
    showScreen('finalGuess1v1Screen');
}

function calculate1v1Result() {
    if (!gameState.totalScores[gameState.player1]) gameState.totalScores[gameState.player1] = 0;
    if (!gameState.totalScores[gameState.player2]) gameState.totalScores[gameState.player2] = 0;
    gameState.totalScores[gameState.winner1v1] += 1;
    showPopup(`🏆 الفائز هو ${gameState.winner1v1}! حصل على نقطة`);
    setTimeout(() => showResults(), 1500);
}

// ========== عرض النتائج ==========
function showResults() {
    const scoresContainer = document.getElementById('scoresList');
    scoresContainer.innerHTML = '';
    let playersToShow = [];
    if (gameState.currentMode === 'vs1') playersToShow = [gameState.player1, gameState.player2];
    else playersToShow = [...gameState.players];
    const sortedPlayers = [...playersToShow].sort((a, b) => (gameState.totalScores[b] || 0) - (gameState.totalScores[a] || 0));
    sortedPlayers.forEach((player, index) => {
        const scoreDiv = document.createElement('div');
        scoreDiv.className = 'score-item';
        scoreDiv.innerHTML = `<span class="score-name">${index === 0 ? '<i class="fas fa-crown" style="color: #f59e0b;"></i> ' : ''}${escapeHtml(player)}</span><span class="score-points">${gameState.totalScores[player] || 0} نقاط</span>`;
        scoresContainer.appendChild(scoreDiv);
    });
    showScreen('resultScreen');
}

function newRound() {
    if (gameState.currentMode === 'guess') initGuessMode();
    else if (gameState.currentMode === 'auction') initAuctionMode();
    else if (gameState.currentMode === 'vs1') init1v1Mode();
}

function changeMode() {
    if (gameState.timer) clearInterval(gameState.timer);
    gameState.currentMode = null;
    gameState.players = [];
    gameState.totalScores = {};
    gameState.player1 = '';
    gameState.player2 = '';
    renderPlayersList();
    showScreen('modeScreen');
}

// ========== تهيئة الأحداث ==========
function initEventListeners() {
    document.getElementById('startBtn').onclick = () => showScreen('modeScreen');
    document.getElementById('aboutBtn').onclick = () => document.getElementById('aboutOverlay').style.display = 'flex';
    document.getElementById('closeAboutBtn').onclick = () => document.getElementById('aboutOverlay').style.display = 'none';
    document.getElementById('backFromModeBtn').onclick = () => showScreen('splashScreen');
    document.getElementById('backFromSetupBtn').onclick = () => showScreen('modeScreen');
    document.getElementById('backFromAuctionBtn').onclick = () => changeMode();
    document.getElementById('backFrom1v1Btn').onclick = () => changeMode();
    document.getElementById('addPlayerBtn').onclick = addPlayer;
    document.getElementById('newPlayerName').addEventListener('keypress', (e) => { if (e.key === 'Enter') addPlayer(); });
    document.getElementById('nextToGameBtn').onclick = () => {
        if (gameState.currentMode === 'guess') {
            if (gameState.players.length < 3) { showPopup('يجب إضافة 3 لاعبين على الأقل'); return; }
            initGuessMode();
        } else if (gameState.currentMode === 'auction') {
            if (gameState.players.length < 2) { showPopup('يجب إضافة لاعبين على الأقل'); return; }
            initAuctionMode();
        }
    };
    document.getElementById('newRoundBtn').onclick = newRound;
    document.getElementById('changeModeBtn').onclick = changeMode;
    
    const player1Input = document.getElementById('player1Name');
    const player2Input = document.getElementById('player2Name');
    const start1v1Btn = document.getElementById('start1v1Btn');
    function check1v1Inputs() {
        const p1 = player1Input.value.trim();
        const p2 = player2Input.value.trim();
        start1v1Btn.disabled = !(p1 && p2 && p1 !== p2);
    }
    player1Input.addEventListener('input', check1v1Inputs);
    player2Input.addEventListener('input', check1v1Inputs);
    start1v1Btn.onclick = () => {
        gameState.player1 = player1Input.value.trim();
        gameState.player2 = player2Input.value.trim();
        gameState.totalScores = {};
        gameState.totalScores[gameState.player1] = 0;
        gameState.totalScores[gameState.player2] = 0;
        gameState.currentMode = 'vs1';
        init1v1Mode();
    };
    
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            gameState.currentMode = card.dataset.mode;
            if (gameState.currentMode === 'vs1') {
                gameState.player1 = '';
                gameState.player2 = '';
                document.getElementById('player1Name').value = '';
                document.getElementById('player2Name').value = '';
                document.getElementById('start1v1Btn').disabled = true;
                showScreen('setup1v1Screen');
            } else {
                gameState.players = [];
                gameState.totalScores = {};
                gameState.spyCount = 1;
                renderPlayersList();
                document.getElementById('nextToGameBtn').disabled = true;
                document.getElementById('spiesConfig').style.display = 'none';
                document.getElementById('spiesCount').textContent = '1';
                const title = document.getElementById('setupTitle');
                const subtitle = document.getElementById('setupSubtitle');
                if (gameState.currentMode === 'auction') {
                    title.textContent = 'إعداد المزاد';
                    subtitle.textContent = 'أضف أسماء اللاعبين للمزاد';
                    document.getElementById('spiesConfig').style.display = 'none';
                } else {
                    title.textContent = 'إعداد اللاعبين';
                    subtitle.textContent = 'أضف أسماء اللاعبين (3 على الأقل)';
                }
                showScreen('setupScreen');
            }
        });
    });
    
    document.getElementById('incrementSpies').onclick = () => {
        let val = parseInt(document.getElementById('spiesCount').textContent);
        const maxSpies = getMaxSpies();
        if (val < maxSpies) { val++; document.getElementById('spiesCount').textContent = val; gameState.spyCount = val; validateSpiesCount(); }
    };
    document.getElementById('decrementSpies').onclick = () => {
        let val = parseInt(document.getElementById('spiesCount').textContent);
        if (val > 1) { val--; document.getElementById('spiesCount').textContent = val; gameState.spyCount = val; validateSpiesCount(); }
    };
    
    document.getElementById('pauseTimerBtn').onclick = () => {
        gameState.isPaused = !gameState.isPaused;
        const btn = document.getElementById('pauseTimerBtn');
        btn.innerHTML = gameState.isPaused ? '<i class="fas fa-play"></i> استئناف' : '<i class="fas fa-pause"></i> إيقاف';
    };
    document.getElementById('skipTimerBtn').onclick = () => { if (gameState.timer) { clearInterval(gameState.timer); showVerification(); } };
}

setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) loadingScreen.style.display = 'none';
    showScreen('splashScreen');
}, 1500);
initEventListeners();