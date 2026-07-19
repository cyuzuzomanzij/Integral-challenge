let questions = [];
let currentQuestion = 0;
let score = 0;
let time = 200;
let timer = null;
let difficulty = "";
let selectedMethod = "";
let totalQuestions = 10;
let isAnswered = false;

const allQuestions = [
// ===== SECTION 1: Basic Integrals (Questions 1-10) =====
{
    question: "∫ x⁵ dx",
    method: "Power Rule",
    answer: "x^6/6 + C",
    options: [
        "Power Rule",
        "Logarithmic Rule",
        "Exponential Rule",
        "Integration by Parts"
    ]
},
{
    question: "∫(4x⁵ + 3x² - 2x + 7) dx",
    method: "Basic Power Rule (Direct Integration)",
    answer: "(2/3)x^6 + x^3 - x^2 + 7x + C",
    options: [
        "Basic Power Rule (Direct Integration)",
        "Integration by Substitution",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫(2x + 1)⁴ dx",
    method: "Integration by Substitution (u = 2x + 1)",
    answer: "(1/10)(2x + 1)^5 + C",
    options: [
        "Integration by Substitution (u = 2x + 1)",
        "Basic Power Rule (Direct Integration)",
        "Integration by Parts",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫(3x²)/(x³ + 1) dx",
    method: "Integration by Substitution (u = x³ + 1)",
    answer: "ln|x^3 + 1| + C",
    options: [
        "Integration by Substitution (u = x³ + 1)",
        "Partial Fractions",
        "Integration by Parts",
        "Basic Power Rule"
    ]
},
{
    question: "∫e^(2x) dx",
    method: "Integration by Substitution (u = 2x)",
    answer: "(1/2)e^(2x) + C",
    options: [
        "Integration by Substitution (u = 2x)",
        "Basic Exponential Rule",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫(1/x) dx",
    method: "Basic Integration Formula (Logarithmic Rule)",
    answer: "ln|x| + C",
    options: [
        "Basic Integration Formula (Logarithmic Rule)",
        "Basic Power Rule",
        "Integration by Substitution",
        "Integration by Parts"
    ]
},
{
    question: "∫sin(3x) dx",
    method: "Integration by Substitution (u = 3x)",
    answer: "-(1/3)cos(3x) + C",
    options: [
        "Integration by Substitution (u = 3x)",
        "Basic Trigonometric Rule",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫cos x dx",
    method: "Basic Integration Formula (Trigonometric Rule)",
    answer: "sin x + C",
    options: [
        "Basic Integration Formula (Trigonometric Rule)",
        "Integration by Substitution",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫(1/(x² + 4)) dx",
    method: "Standard Integral Formula (arctan)",
    answer: "(1/2)arctan(x/2) + C",
    options: [
        "Standard Integral Formula (arctan)",
        "Partial Fractions",
        "Integration by Substitution",
        "Integration by Parts"
    ]
},
{
    question: "∫(2x)/(x² + 1) dx",
    method: "Integration by Substitution (u = x² + 1)",
    answer: "ln|x^2 + 1| + C",
    options: [
        "Integration by Substitution (u = x² + 1)",
        "Partial Fractions",
        "Basic Power Rule",
        "Integration by Parts"
    ]
},
{
    question: "∫ 1/(x⁴+1) dx",
    method: "Partial Fractions (Factor x⁴+1)",
    answer: "(1/(2√2))ln|(x²+√2x+1)/(x²-√2x+1)| + (1/√2)arctan(√2x/(1-x²)) + C",
    options: [
        "Partial Fractions (Factor x⁴+1)",
        "Trigonometric Substitution",
        "Integration by Parts",
        "Substitution Rule"
    ]
},
{
    question: "∫ x/(x⁴+x²+1) dx",
    method: "Substitution + Complete Square",
    answer: "(1/(2√3))arctan((2x²+1)/√3) + C",
    options: [
        "Substitution + Complete Square",
        "Partial Fractions",
        "Integration by Parts",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ 1/(x⁴-x²+1) dx",
    method: "Factor Denominator",
    answer: "(1/(2√3))arctan((x²-1)/(√3x)) + (1/(2√3))ln|(x²+√3x+1)/(x²-√3x+1)| + C",
    options: [
        "Factor Denominator",
        "Partial Fractions",
        "Trigonometric Substitution",
        "Integration by Parts"
    ]
},
{
    question: "∫ (x²-1)/(x⁴+x²+1) dx",
    method: "Partial Fractions",
    answer: "(1/2)ln|(x²+x+1)/(x²-x+1)| + C",
    options: [
        "Partial Fractions",
        "Substitution Rule",
        "Integration by Parts",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ 1/(x³+8) dx",
    method: "Partial Fractions",
    answer: "(1/12)ln|(x+2)²/(x²-2x+4)| + (1/(6√3))arctan((2x-2)/(2√3)) + C",
    options: [
        "Partial Fractions",
        "Trigonometric Substitution",
        "Integration by Parts",
        "Substitution Rule"
    ]
},
{
    question: "∫ √(tan x) dx",
    method: "Substitution (t = √tan x)",
    answer: "(1/√2)[arctan(√(2tan x)-1) - arctan(√(2tan x)+1)] + (1/(2√2))ln|(√(2tan x)+√(2cot x)+2)/(√(2tan x)+√(2cot x)-2)| + C",
    options: [
        "Substitution (t = √tan x)",
        "Trigonometric Identity",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫ 1/(e^x + e^(-x) + 2) dx",
    method: "Recognize Perfect Square",
    answer: "-2/(e^x+1) + C",
    options: [
        "Recognize Perfect Square",
        "Substitution Rule",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫ x^(3/2)/√(1+x) dx",
    method: "Trigonometric Substitution (x = tan²θ)",
    answer: "(x^(3/2)/3)√(1+x) - (x^(1/2)/2)√(1+x) + (1/2)ln|√x + √(1+x)| + C",
    options: [
        "Trigonometric Substitution (x = tan²θ)",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫ 1/(x+√(x²+x+1)) dx",
    method: "Substitution (u = x + √(x²+x+1))",
    answer: "ln|x + √(x²+x+1)| - (1/2)ln(2x+1+2√(x²+x+1)) + C",
    options: [
        "Substitution (u = x + √(x²+x+1))",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ x²/(x²+1)² dx",
    method: "Trigonometric Substitution (x = tan θ)",
    answer: "(1/2)[x/(x²+1) + arctan x] + C",
    options: [
        "Trigonometric Substitution (x = tan θ)",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ e^(2x) sin(3x) dx",
    method: "Integration by Parts (twice, cyclic)",
    answer: "e^(2x)(2sin3x - 3cos3x)/13 + C",
    options: [
        "Integration by Parts (twice, cyclic)",
        "Substitution Rule",
        "Trigonometric Substitution",
        "Partial Fractions"
    ]
},
{
    question: "∫ e^x cos² x dx",
    method: "Trigonometric Identity + Integration by Parts",
    answer: "(1/2)e^x + (1/10)e^x(2sin2x + cos2x) + C",
    options: [
        "Trigonometric Identity + Integration by Parts",
        "Substitution Rule",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ x² ln(1+x²) dx",
    method: "Integration by Parts (u = ln(1+x²), dv = x² dx)",
    answer: "(x³/3)ln(1+x²) - (2x³/9) + (2x/3) - (2/3)arctan x + C",
    options: [
        "Integration by Parts (u = ln(1+x²), dv = x² dx)",
        "Substitution Rule",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ x sin x/(1+cos²x) dx",
    method: "Integration by Parts (u = x, dv = sin x/(1+cos²x) dx)",
    answer: "-x arctan(cos x) + (1/2)ln(1+cos²x) + C",
    options: [
        "Integration by Parts (u = x, dv = sin x/(1+cos²x) dx)",
        "Substitution Rule",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ x³ arctan x dx",
    method: "Integration by Parts (u = arctan x, dv = x³ dx)",
    answer: "(x⁴/4)arctan x - (x³/12) + (x/4) - (1/4)arctan x + C",
    options: [
        "Integration by Parts (u = arctan x, dv = x³ dx)",
        "Substitution Rule",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ x³ cos(x²) dx",
    method: "Substitution (u = x²) + Integration by Parts",
    answer: "(x²/2)sin(x²) + (1/2)cos(x²) + C",
    options: [
        "Substitution (u = x²) + Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution",
        "Basic Power Rule"
    ]
},
{
    question: "∫ e^(√x) dx",
    method: "Substitution (u = √x) + Integration by Parts",
    answer: "2e^(√x)(√x - 1) + C",
    options: [
        "Substitution (u = √x) + Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution",
        "Basic Power Rule"
    ]
},
{
    question: "∫ x ln(1+x) dx",
    method: "Integration by Parts (u = ln(1+x), dv = x dx)",
    answer: "(x²/2)ln(1+x) - x²/4 + x/2 - (1/2)ln(1+x) + C",
    options: [
        "Integration by Parts (u = ln(1+x), dv = x dx)",
        "Substitution Rule",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ sin⁵ x cos² x dx",
    method: "Trigonometric Substitution (u = cos x)",
    answer: "-cos³x/3 + (2/5)cos⁵x - (1/7)cos⁷x + C",
    options: [
        "Trigonometric Substitution (u = cos x)",
        "Integration by Parts",
        "Partial Fractions",
        "Basic Power Rule"
    ]
},
{
    question: "∫ cos⁵ x sin⁴ x dx",
    method: "Trigonometric Substitution (u = sin x)",
    answer: "(1/5)sin⁵x - (2/7)sin⁷x + (1/9)sin⁹x + C",
    options: [
        "Trigonometric Substitution (u = sin x)",
        "Integration by Parts",
        "Partial Fractions",
        "Basic Power Rule"
    ]
},
{
    question: "∫ tan⁵ x sec³ x dx",
    method: "Trigonometric Substitution (u = sec x)",
    answer: "(1/7)sec⁷x - (2/5)sec⁵x + (1/3)sec³x + C",
    options: [
        "Trigonometric Substitution (u = sec x)",
        "Integration by Parts",
        "Partial Fractions",
        "Basic Power Rule"
    ]
},
{
    question: "∫ sec⁵ x dx",
    method: "Reduction Formula",
    answer: "(1/4)sec³x tan x + (3/8)sec x tan x + (3/8)ln|sec x + tan x| + C",
    options: [
        "Reduction Formula",
        "Integration by Parts",
        "Trigonometric Substitution",
        "Partial Fractions"
    ]
},
{
    question: "∫ sin x/(1+sin x) dx",
    method: "Multiply by (1-sin x) or t = tan(x/2)",
    answer: "x + cos x/(1+sin x) + C",
    options: [
        "Multiply by (1-sin x) or t = tan(x/2)",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ 1/(3+5sin x) dx",
    method: "Weierstrass Substitution (t = tan(x/2))",
    answer: "(1/4)ln|(3tan(x/2)+5-4)/(3tan(x/2)+5+4)| + C",
    options: [
        "Weierstrass Substitution (t = tan(x/2))",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ 1/(2+cos x) dx",
    method: "Weierstrass Substitution (t = tan(x/2))",
    answer: "(2/√3)arctan((1/√3)tan(x/2)) + C",
    options: [
        "Weierstrass Substitution (t = tan(x/2))",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ √(x²+4)/x dx",
    method: "Trigonometric Substitution (x = 2 tan θ)",
    answer: "√(x²+4) - 2ln|(2+√(x²+4))/x| + C",
    options: [
        "Trigonometric Substitution (x = 2 tan θ)",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ √(x²-9)/x² dx",
    method: "Trigonometric Substitution (x = 3 sec θ)",
    answer: "-√(x²-9)/x + ln|x+√(x²-9)| + C",
    options: [
        "Trigonometric Substitution (x = 3 sec θ)",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ x²√(4-x²) dx",
    method: "Trigonometric Substitution (x = 2 sin θ)",
    answer: "(x/8)(2x²-4)√(4-x²) + 2arcsin(x/2) + C",
    options: [
        "Trigonometric Substitution (x = 2 sin θ)",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ √(x²+2x+3) dx",
    method: "Complete Square + Trig Substitution",
    answer: "(x+1)/2√(x²+2x+3) + ln|x+1+√(x²+2x+3)| + C",
    options: [
        "Complete Square + Trig Substitution",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ x/√(x²+2x+3) dx",
    method: "Complete Square + Split Numerator",
    answer: "√(x²+2x+3) - ln|x+1+√(x²+2x+3)| + C",
    options: [
        "Complete Square + Split Numerator",
        "Integration by Parts",
        "Partial Fractions",
        "Substitution Rule"
    ]
},
{
    question: "∫ 1/(x√(x²+x+1)) dx",
    method: "Substitution (u = 1/x) + Complete Square",
    answer: "-ln|1/x + √(x²+x+1)/x| + (1/√3)arctan((2x+1)/√3) + C",
    options: [
        "Substitution (u = 1/x) + Complete Square",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫ (3x+1)/√(x²+2x+3) dx",
    method: "Split Numerator + Substitution",
    answer: "3√(x²+2x+3) - 2ln|x+1+√(x²+2x+3)| + C",
    options: [
        "Split Numerator + Substitution",
        "Integration by Parts",
        "Partial Fractions",
        "Trigonometric Substitution"
    ]
},
{
    question: "∫₀^π x sin x/(1+cos²x) dx",
    method: "Symmetry Property (x → π-x)",
    answer: "π²/4",
    options: [
        "Symmetry Property (x → π-x)",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^(π/2) ln(sin x) dx",
    method: "Symmetry Property",
    answer: "-(π/2)ln2",
    options: [
        "Symmetry Property",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^∞ x² e^(-x²) dx",
    method: "Gamma Function",
    answer: "√π/4",
    options: [
        "Gamma Function",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^∞ x e^(-x²) dx",
    method: "Substitution (u = x²)",
    answer: "1/2",
    options: [
        "Substitution (u = x²)",
        "Gamma Function",
        "Integration by Parts",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^∞ e^(-x²) dx",
    method: "Polar Coordinates / Gamma Function",
    answer: "√π/2",
    options: [
        "Polar Coordinates / Gamma Function",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^(π/2) sin²x cos²x dx",
    method: "Trigonometric Identity (sin²x cos²x = sin²2x/4)",
    answer: "π/16",
    options: [
        "Trigonometric Identity (sin²x cos²x = sin²2x/4)",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^1 x²(1-x)³ dx",
    method: "Beta Function",
    answer: "1/60",
    options: [
        "Beta Function",
        "Integration by Parts",
        "Substitution Rule",
        "Partial Fractions"
    ]
},
{
    question: "∫₀^∞ e^(-x) sin x dx",
    method: "Integration by Parts (twice)",
    answer: "1/2",
    options: [
        "Integration by Parts (twice)",
        "Laplace Transform",
        "Substitution Rule",
        "Partial Fractions"
    ]
}

];

const welcome = document.getElementById("welcome");
const difficultyScreen = document.getElementById("difficultyScreen");
const gameScreen = document.getElementById("gameScreen");
const finalScreen = document.getElementById("finalScreen");
const startBtn = document.getElementById("start");
const questionText = document.getElementById("question");
const optionButtons = document.querySelectorAll(".optionBtn");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitAnswer");
const userAnswer = document.getElementById("userAnswer");

startBtn.onclick = function() {
    welcome.style.display = "none";
    difficultyScreen.style.display = "block";
};

function setDifficulty(level) {
    difficulty = level;
    if (level === "Easy") totalQuestions = 10;
    else if (level === "Medium") totalQuestions = 15;
    else totalQuestions = 20;

    difficultyScreen.style.display = "none";
    gameScreen.style.display = "block";
    document.getElementById("totalQuestionsDisplay").innerHTML = totalQuestions;
    startGame();
}

function startGame() {
    currentQuestion = 0;
    score = 0;
    isAnswered = false;
    document.getElementById("score").innerHTML = score;
    questions = shuffle([...allQuestions]).slice(0, totalQuestions);
    showQuestion();
}

function showQuestion() {
    isAnswered = false;
    selectedMethod = "";
    userAnswer.value = "";
    feedback.innerHTML = "Select a method and enter your answer, then click Submit.";
    feedback.className = "";
    nextBtn.style.display = "none";
    submitBtn.style.display = "inline-block";
    submitBtn.disabled = false;

    let q = questions[currentQuestion];
    document.getElementById("questionNumber").innerHTML = currentQuestion + 1;
    questionText.innerHTML = q.question;

    optionButtons.forEach((button, index) => {
        button.innerHTML = q.options[index];
        button.disabled = false;
        button.className = "optionBtn";
        button.style.backgroundColor = "";
        button.style.borderColor = "";

        button.onclick = function() {
            if (!isAnswered) {
                selectedMethod = button.innerHTML;
                optionButtons.forEach(btn => {
                    btn.className = "optionBtn";
                });
                button.className = "optionBtn selected";
            }
        };
    });

    startTimer();
}

function startTimer() {
    clearInterval(timer);
    time = 200;
    document.getElementById("timer").innerHTML = time;
    document.getElementById("timer").className = "";

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerHTML = time;

        if (time <= 10) {
            document.getElementById("timer").className = "warning";
        }

        if (time <= 0) {
            clearInterval(timer);
            if (!isAnswered) {
                handleTimeout();
            }
        }
    }, 1000);
}

function handleTimeout() {
    isAnswered = true;
    let q = questions[currentQuestion];
    
    feedback.innerHTML = "⏰ Time's Up!";
    feedback.className = "timeout";
    
    let correctMethod = q.method;
    let correctAnswer = q.answer;
    
    optionButtons.forEach((btn, index) => {
        btn.disabled = true;
        if (btn.innerHTML === correctMethod) {
            btn.className = "optionBtn correct-answer";
        }
    });
    
    userAnswer.value = "⏰ " + correctAnswer;
    userAnswer.style.borderColor = "#f59e0b";
    
    submitBtn.style.display = "none";
    nextBtn.style.display = "inline-block";
    submitBtn.disabled = true;
}

function normalizeAnswer(str) {
    return str
        .toLowerCase()
        .replace(/\s/g, '')
        .replace(/\\/g, '')
        .replace(/\*/g, '')
        .replace(/\+c/g, '')
        .replace(/\+C/g, '')
        .replace(/c$/g, '')
        .replace(/^c/g, '')
        .replace(/\./g, '')
        .trim();
}

function answersMatch(user, correct) {
    if (user === correct) return true;
    
    let userParts = user.split('+').map(p => p.trim()).filter(p => p !== '');
    let correctParts = correct.split('+').map(p => p.trim()).filter(p => p !== '');
    
    if (userParts.length !== correctParts.length) return false;
    
    let sortedUser = [...userParts].sort();
    let sortedCorrect = [...correctParts].sort();
    
    for (let i = 0; i < sortedUser.length; i++) {
        if (sortedUser[i] !== sortedCorrect[i]) return false;
    }
    
    return true;
}

submitBtn.onclick = function() {
    if (isAnswered) return;
    
    let q = questions[currentQuestion];
    let methodScore = 0;
    let answerScore = 0;

    if (selectedMethod === "") {
        feedback.innerHTML = "⚠️ Please select a method first!";
        feedback.className = "wrong";
        return;
    }

    let user = userAnswer.value.trim();
    if (user === "") {
        feedback.innerHTML = "⚠️ Please enter your answer!";
        feedback.className = "wrong";
        return;
    }

    if (user.length < 2) {
        feedback.innerHTML = "⚠️ Please enter a valid answer!";
        feedback.className = "wrong";
        return;
    }

    isAnswered = true;

    if (selectedMethod === q.method) {
        methodScore = 1;
    }

    let userClean = normalizeAnswer(user);
    let correctClean = normalizeAnswer(q.answer);

    if (answersMatch(userClean, correctClean)) {
        answerScore = 1;
    }

    let total = methodScore + answerScore;
    score += total;
    document.getElementById("score").innerHTML = score;

    let methodEmoji = methodScore ? "✅" : "❌";
    let answerEmoji = answerScore ? "✅" : "❌";

    feedback.innerHTML = `
        <strong>Method:</strong> ${methodEmoji} ${methodScore ? "Correct!" : "Wrong"}<br>
        <strong>Answer:</strong> ${answerEmoji} ${answerScore ? "Correct!" : "Wrong"}<br><br>
        <strong>+${total} point${total !== 1 ? 's' : ''}</strong>
    `;

    if (methodScore && answerScore) {
        feedback.className = "correct";
    } else if (!methodScore && !answerScore) {
        feedback.className = "wrong";
    } else {
        feedback.className = "partial";
    }

    if (!methodScore) {
        feedback.innerHTML += `<br>✅ Correct method: <strong>${q.method}</strong>`;
    }
    if (!answerScore) {
        feedback.innerHTML += `<br>✅ Correct answer: <strong>${q.answer}</strong>`;
    }

    optionButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.innerHTML === q.method) {
            btn.className = "optionBtn correct-answer";
        } else if (btn.innerHTML === selectedMethod && btn.innerHTML !== q.method) {
            btn.className = "optionBtn wrong-answer";
        }
    });

    userAnswer.style.borderColor = answerScore ? "#4ade80" : "#f87171";
    
    submitBtn.style.display = "none";
    nextBtn.style.display = "inline-block";
    submitBtn.disabled = true;
    clearInterval(timer);
};

nextBtn.onclick = function() {
    currentQuestion++;
    if (currentQuestion < totalQuestions) {
        showQuestion();
    } else {
        endGame();
    }
};

function endGame() {
    gameScreen.style.display = "none";
    finalScreen.style.display = "block";

    document.getElementById("finalScore").innerHTML = score;
    document.getElementById("finalScoreValue").innerHTML = score;
    document.getElementById("finalTotal").innerHTML = totalQuestions;

    let maxPossible = totalQuestions * 2;
    let accuracy = Math.round((score / maxPossible) * 100);
    document.getElementById("finalAccuracy").innerHTML = accuracy + "%";

    let remark = "";
    if (accuracy >= 90) remark = "🏆 Outstanding! Integration Master!";
    else if (accuracy >= 75) remark = "🌟 Excellent Work! Keep it up!";
    else if (accuracy >= 60) remark = "👍 Good Job! Practice more!";
    else if (accuracy >= 40) remark = "📖 Keep Practicing! You'll get better!";
    else remark = "💪 Don't give up! Review the methods and try again!";
    document.getElementById("remark").innerHTML = remark;
}

function restartGame() {
    finalScreen.style.display = "none";
    welcome.style.display = "block";
    clearInterval(timer);
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}