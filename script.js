/* EasyCode – Java Training Website
   Script File – Quiz + Nav Highlight */

/* 1) Navigation active link */
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add("active");
        }
    });

    initQuiz();
});

/* 2) Quiz Data */
const quizData = {
    input: [
        {
            question: "Which Java class is used to read user input?",
            a: "Scanner",
            b: "Reader",
            c: "InputDevice",
            correct: "a"
        },
        {
            question: "Which method reads an integer from input?",
            a: "scanInt()",
            b: "nextInt()",
            c: "readInt()",
            correct: "b"
        },
        {
            question: "Which package contains Scanner?",
            a: "java.scan",
            b: "java.util",
            c: "java.io",
            correct: "b"
        }
    ],
    operators: [
        {
            question: "What is the result of 10 % 3?",
            a: "1",
            b: "3",
            c: "0",
            correct: "a"
        },
        {
            question: "Which operator is used for multiplication?",
            a: "*",
            b: "x",
            c: "multiply",
            correct: "a"
        },
        {
            question: "What is 5 + 7?",
            a: "10",
            b: "12",
            c: "14",
            correct: "b"
        }
    ],
    conditions: [
        {
            question: "Which keyword starts a condition in Java?",
            a: "when",
            b: "if",
            c: "condition",
            correct: "b"
        },
        {
            question: "Which operator means 'equal to'?",
            a: "=",
            b: "==",
            c: "===",
            correct: "b"
        },
        {
            question: "How do you write OR in Java?",
            a: "or",
            b: "||",
            c: "&&",
            correct: "b"
        }
    ],
    loops: [
        {
            question: "Which loop repeats a known number of times?",
            a: "for",
            b: "while",
            c: "repeat",
            correct: "a"
        },
        {
            question: "Which loop runs while a condition is true?",
            a: "loop",
            b: "while",
            c: "until",
            correct: "b"
        },
        {
            question: "Which keyword exits a loop?",
            a: "stop",
            b: "break",
            c: "exit",
            correct: "b"
        }
    ]
};

/* 3) Quiz Logic */
function initQuiz() {
    const topicButtons = document.querySelectorAll("#quiz-topic-buttons [data-topic]");
    const quizBox = document.getElementById("quiz-box");
    if (!quizBox || topicButtons.length === 0) return;

    let currentTopic = null;
    let currentIndex = 0;
    let score = 0;

    topicButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            currentTopic = btn.dataset.topic;
            currentIndex = 0;
            score = 0;
            loadQuestion();
        });
    });

    function loadQuestion() {
        const set = quizData[currentTopic];
        const q = set[currentIndex];

        quizBox.innerHTML = `
            <h2>${prettyTitle(currentTopic)} – Question ${currentIndex + 1}</h2>
            <p class="quiz-question">${q.question}</p>
            <form id="quiz-form">
                <div class="quiz-options">
                    <label><input type="radio" name="answer" value="a"> ${q.a}</label>
                    <label><input type="radio" name="answer" value="b"> ${q.b}</label>
                    <label><input type="radio" name="answer" value="c"> ${q.c}</label>
                </div>
                <button type="submit" class="primary-btn">Submit</button>
            </form>
            <p class="quiz-progress">Question ${currentIndex + 1} of ${set.length}</p>
        `;

        const form = document.getElementById("quiz-form");
        form.addEventListener("submit", e => {
            e.preventDefault();
            const data = new FormData(form);
            const answer = data.get("answer");
            if (!answer) return;

            if (answer === q.correct) score++;

            currentIndex++;
            if (currentIndex < set.length) {
                loadQuestion();
            } else {
                quizBox.innerHTML = `
                    <h2>${prettyTitle(currentTopic)} – Result</h2>
                    <p class="quiz-question">Your score is ${score} out of ${set.length}.</p>
                    <button class="primary-btn" id="restart-quiz">Try Again</button>
                `;
                document.getElementById("restart-quiz")
                    .addEventListener("click", () => {
                        currentIndex = 0;
                        score = 0;
                        loadQuestion();
                    });
            }
        });
    }

    function prettyTitle(topic) {
        switch (topic) {
            case "input": return "Input/Output Quiz";
            case "operators": return "Operators Quiz";
            case "conditions": return "Conditions Quiz";
            case "loops": return "Loops Quiz";
            default: return "Quiz";
        }
    }
}
