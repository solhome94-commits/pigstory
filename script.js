const quizData = [
    {
        question: "첫째 돼지는 무엇으로 집을 지었나요?",
        options: ["벽돌", "짚", "나무", "철"],
        answer: 1 // 짚
    },
    {
        question: "셋째 돼지의 집이 늑대의 입김에도 무너지지 않은 이유는 무엇인가요?",
        options: ["운이 좋아서", "늑대가 약하게 불어서", "튼튼한 벽돌로 지어서", "본드로 붙여서"],
        answer: 2 // 튼튼한 벽돌로 지어서
    },
    {
        question: "늑대가 굴뚝으로 들어오려 할 때 셋째 돼지는 어떻게 했나요?",
        options: ["도망갔다", "뜨거운 물을 끓였다", "늑대와 싸웠다", "잠을 잤다"],
        answer: 1 // 뜨거운 물을 끓였다
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
    // Reset state
    optionsEl.innerHTML = "";
    resultEl.innerHTML = "";
    nextBtn.style.display = "none";

    if (currentQuestion >= quizData.length) {
        showFinalResult();
        return;
    }

    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}. ${currentQuiz.question}`;

    currentQuiz.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const currentQuiz = quizData[currentQuestion];
    const buttons = optionsEl.querySelectorAll("button");
    
    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQuiz.answer) {
        score++;
        buttons[selectedIndex].style.backgroundColor = "#d4edda"; // Green
        resultEl.textContent = "정답입니다! 👏";
        resultEl.style.color = "green";
    } else {
        buttons[selectedIndex].style.backgroundColor = "#f8d7da"; // Red
        buttons[currentQuiz.answer].style.backgroundColor = "#d4edda"; // Show correct answer
        resultEl.textContent = "틀렸어요.. 😢";
        resultEl.style.color = "red";
    }

    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function showFinalResult() {
    questionEl.textContent = "모든 문제를 풀었어요!";
    optionsEl.innerHTML = "";
    
    let message = "";
    if (score === quizData.length) {
        message = "와우! 완벽해요! 이야기를 정말 잘 이해했네요! 🎉";
    } else if (score >= 1) {
        message = "잘했어요! 이야기를 다시 읽어보면 백점을 맞을 수 있을 거예요. 👍";
    } else {
        message = "괜찮아요. 이야기를 다시 한번 재미있게 읽어볼까요? 😊";
    }

    resultEl.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 1rem;">점수: ${score} / ${quizData.length}</div>
        <div style="font-size: 1.2rem; color: #555;">${message}</div>
        <div style="margin-top: 2rem;">
            <a href="index.html" class="cta-button">홈으로 가기</a>
            <a href="game.html" class="cta-button" style="background-color: var(--secondary-color); color: white; margin-left:10px;">다시 하기</a>
        </div>
    `;
    nextBtn.style.display = "none";
}

// Start game
loadQuestion();
