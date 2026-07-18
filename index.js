const questions = {

    Easy: [

        {
            question: "∫ x⁵ dx",
            options: [
                "Power Rule",
                "Logarithmic Rule",
                "Exponential Rule",
                "Integration by Parts"
            ],
            answer: "Power Rule"
        },

        {
            question: "∫ eˣ dx",
            options: [
                "Power Rule",
                "Exponential Rule",
                "Trigonometric Rule",
                "Integration by Parts"
            ],
            answer: "Exponential Rule"
        },

        {
            question: "∫ sin x dx",
            options: [
                "Power Rule",
                "Trigonometric Rule",
                "Logarithmic Rule",
                "Substitution"
            ],
            answer: "Trigonometric Rule"
        },

        {
            question: "∫ dx/x",
            options: [
                "Logarithmic Rule",
                "Power Rule",
                "Exponential Rule",
                "By Parts"
            ],
            answer: "Logarithmic Rule"
        }

    ],


    Medium: [

        {
            question: "∫ e³ˣ dx",
            options: [
                "Power Rule",
                "Exponential Rule",
                "Logarithmic Rule",
                "Trigonometric Rule"
            ],
            answer: "Exponential Rule"
        },

        {
            question: "∫ x cos(x) dx",
            options: [
                "Integration by Parts",
                "Power Rule",
                "Logarithmic Rule",
                "Substitution"
            ],
            answer: "Integration by Parts"
        },

        {
            question: "∫ f(g(x))g'(x) dx",
            options: [
                "Substitution",
                "Power Rule",
                "Exponential Rule",
                "By Parts"
            ],
            answer: "Substitution"
        }

    ],


    Hard: [

        {
            question: "∫ u dv",
            options: [
                "Integration by Parts",
                "Power Rule",
                "Logarithmic Rule",
                "Trigonometric Rule"
            ],
            answer: "Integration by Parts"
        },

        {
            question: "∫ dx/(a²+x²)",
            options: [
                "Inverse Trigonometric",
                "Power Rule",
                "Exponential Rule",
                "Logarithmic Rule"
            ],
            answer: "Inverse Trigonometric"
        },

        {
            question: "∫ₐᵇ f(x) dx",
            options: [
                "Definite Integral",
                "Power Rule",
                "Substitution",
                "By Parts"
            ],
            answer: "Definite Integral"
        }

    ]

};


let difficulty = "";

let currentQuestions = [];

let currentQuestion = 0;

let score = 0;

let time = 40;

let timer;


const welcome = document.getElementById("welcome");

const difficultyScreen = document.getElementById("difficultyScreen");

const gameScreen = document.getElementById("gameScreen");

const finalScreen = document.getElementById("finalScreen");


const question = document.getElementById("question");

const options = document.querySelectorAll(".optionBtn");

const feedback = document.getElementById("feedback");


const scoreDisplay = document.getElementById("score");

const timerDisplay = document.getElementById("timer");

const questionNumber = document.getElementById("questionNumber");

const finalScore = document.getElementById("finalScore");

const remark = document.getElementById("remark");



document.getElementById("start").onclick = function(){

    welcome.style.display = "none";

    difficultyScreen.style.display = "block";

};



function setDifficulty(level){

    difficulty = level;

    currentQuestions = questions[level];

    difficultyScreen.style.display = "none";

    gameScreen.style.display = "block";

    startGame();

}



function startGame(){

    currentQuestion = 0;

    score = 0;

    scoreDisplay.textContent = score;

    loadQuestion();

}



function loadQuestion(){

    clearInterval(timer);

    time = 40;

    timerDisplay.textContent = time;

    startTimer();


    let q = currentQuestions[currentQuestion];

    question.textContent = q.question;

    questionNumber.textContent = currentQuestion + 1;


    for(let i = 0; i < options.length; i++){

        options[i].textContent = q.options[i];

        options[i].style.backgroundColor = "aqua";

    }


    feedback.textContent = "";

}



function checkAnswer(selected){

    let correct = currentQuestions[currentQuestion].answer;


    if(selected === correct){

        feedback.textContent = "✅ Correct!";

        feedback.style.color = "green";

        score++;

        scoreDisplay.textContent = score;

    }

    else{

        feedback.textContent = "❌ Wrong! Correct answer: " + correct;

        feedback.style.color = "red";

    }

}



function nextQuestion(){

    currentQuestion++;


    if(currentQuestion < currentQuestions.length){

        loadQuestion();

    }

    else{

        endGame();

    }

}



function startTimer(){

    timer = setInterval(function(){

        time--;

        timerDisplay.textContent = time;


        if(time <= 0){

            clearInterval(timer);

            feedback.textContent = "⏰ Time is over!";

            nextQuestion();

        }


    },1000);

}




function endGame(){

    clearInterval(timer);

    gameScreen.style.display = "none";

    finalScreen.style.display = "block";

    finalScore.textContent = score;


    if(score >= 9){

        remark.textContent = "Excellent! 🎉";

    }

    else if(score >= 5){

        remark.textContent = "Very Good! 👍";

    }

    else{

        remark.textContent = "Keep Practicing 📚";

    }

}




function restartGame(){

    finalScreen.style.display = "none";

    difficultyScreen.style.display = "block";

}