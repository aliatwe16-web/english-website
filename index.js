// ==================== Navigation Toggle ====================
document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true" || false;
            navToggle.setAttribute("aria-expanded", !expanded);
            navMenu.style.display = !expanded ? "block" : "none";
        });
    }
});

// ==================== Quiz Handling ====================
document.addEventListener("DOMContentLoaded", () => {
    const quizzes = document.querySelectorAll("fieldset");

    quizzes.forEach(fieldset => {
        fieldset.addEventListener("change", (e) => {
            const selected = fieldset.querySelector('input[type="radio"]:checked');
            if (!selected) return;

            // Simple feedback: mark selected option
            fieldset.querySelectorAll("label").forEach(label => {
                label.style.color = "#333"; // reset
            });
            const label = fieldset.querySelector(`label[for="${selected.id}"]`);
            label.style.color = "#1a73e8"; // highlight selected
        });
    });
});

// ==================== Stopwatch for Free Writing ====================
document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("timer-display");
    const startBtn = document.getElementById("timer-start");
    const stopBtn = document.getElementById("timer-stop");
    const resetBtn = document.getElementById("timer-reset");

    if (!display || !startBtn || !stopBtn || !resetBtn) return;

    let timer = 15 * 60; // 15 minutes in seconds
    let intervalId = null;

    const updateDisplay = () => {
        const minutes = Math.floor(timer / 60).toString().padStart(2, "0");
        const seconds = (timer % 60).toString().padStart(2, "0");
        display.textContent = `${minutes}:${seconds}`;
    };

    const startTimer = () => {
        if (intervalId) return;
        intervalId = setInterval(() => {
            if (timer <= 0) {
                clearInterval(intervalId);
                intervalId = null;
                alert("Time is up!");
                return;
            }
            timer--;
            updateDisplay();
        }, 1000);
    };

    const stopTimer = () => {
        clearInterval(intervalId);
        intervalId = null;
    };

    const resetTimer = () => {
        stopTimer();
        timer = 15 * 60;
        updateDisplay();
    };

    startBtn.addEventListener("click", startTimer);
    stopBtn.addEventListener("click", stopTimer);
    resetBtn.addEventListener("click", resetTimer);

    updateDisplay();
});

// ==================== Random Topic Generator ====================
document.addEventListener("DOMContentLoaded", () => {
    const topicDisplay = document.getElementById("random-topic");
    const newTopicBtn = document.getElementById("new-topic-btn");

    const topics = [
        "My Favorite Hobby",
        "A Memorable Trip",
        "The Best Meal I Ever Had",
        "A Person I Admire",
        "Daily Routine",
        "My Dream Job",
        "An Unforgettable Experience",
        "Describe Your City",
        "A Fun Weekend Activity",
        "A Movie That Inspired Me"
    ];

    // Function to pick and display a random topic
    function displayRandomTopic() {
        if (!topicDisplay) return;

        let randomTopic;
        do {
            randomTopic = topics[Math.floor(Math.random() * topics.length)];
        } while (randomTopic === topicDisplay.textContent); // avoid repeating the same topic

        topicDisplay.textContent = randomTopic;
    }

    // Show a topic when the page loads
    displayRandomTopic();

    // Show a new topic when the button is clicked
    if (newTopicBtn) {
        newTopicBtn.addEventListener("click", displayRandomTopic);
    }
});


// ==================== Quiz True/False Toggle Example ====================
document.addEventListener("DOMContentLoaded", () => {
    const tfQuizzes = document.querySelectorAll("fieldset");

    tfQuizzes.forEach(fieldset => {
        fieldset.addEventListener("click", (e) => {
            if (e.target.tagName === "LABEL") {
                // optional: show feedback or store answer
                console.log(`Selected: ${e.target.textContent}`);
            }
        });
    });
});

// stopWatch
var secondHTML = document.getElementById("second");
var tensHTML = document.getElementById("tens");
var minuteHTML = document.getElementById("minute")
var hourHtTML = document.getElementById("hour")


var startBtn = document.getElementById("btn-start");
var finishBtn = document.getElementById("btn-stop");
var resetBtn = document.getElementById("btn-reset");
// variable that store time
let interval
let second = 0
let tens = 0
let minute = 0
let hour = 0

startBtn.addEventListener("click", function () {
    interval = setInterval(startTimer, 10) // setInterval(functionName, timeInMilliseconds)

});
function startTimer() {
    tens++;
    if (tens < 10) {
        tensHTML.textContent = "0" + tens
    }

    if (tens < 100 && tens > 10) {
        tensHTML.textContent = tens
    }
    if (tens >= 100) {
        second++
        tens = 0
        tensHTML.textContent = tens

    }
    if (second < 10) {
        secondHTML.textContent = "0" + second
    }
    if (second < 60 && second >= 10) {
        secondHTML.textContent = second
    }
    // 
    if (second >= 60) {
        minute++
        second = 0
        secondHTML.textContent = "00"
    }
    if (minute < 10) {
        minuteHTML.textContent = "0" + minute
    }
    if (minute < 60 && minute >= 10) {
        minuteHTML.textContent = minute

    }
    if (minute >= 60) {
        hour++
        minute = 0
        minuteHTML.textContent = "00"

    }
    if (hour < 10) {
        hourHtTML.textContent = "0" + hour
    }


}
finishBtn.addEventListener("click", function () {
    clearInterval(interval)
}

)
resetBtn.addEventListener("click", function () {
    clearInterval(interval)
    tens = 0
    second = 0
    minute = 0
    hour = 0
    tensHTML.textContent = "00";
    secondHTML.textContent = "00";
    minuteHTML.textContent = "00";
    hourHtTML.textContent = "00"
}

)
/* ==================== VOCABULARY INTERACTIONS ==================== */

// Pronunciation
document.querySelectorAll(".vocab-audio").forEach(button => {
    button.addEventListener("click", () => {
        const word = button.closest(".vocab-card")
            .querySelector(".vocab-word").innerText;
        const utterance = new SpeechSynthesisUtterance(word);
        speechSynthesis.speak(utterance);
    });
});

// Filtering
const filters = document.querySelectorAll(".vocab-filter");
const cards = document.querySelectorAll(".vocab-card");

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        filters.forEach(f => f.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        cards.forEach(card => {
            card.style.display =
                category === "all" || card.dataset.category === category
                    ? "block"
                    : "none";
        });
    });
});
// Quiz logic for your existing HTML (radio inputs inside .reading-quiz form)
(() => {
    const quizEl = document.querySelector(".reading-quiz");
    if (!quizEl) return;

    const form = quizEl.querySelector("form");
    if (!form) return;

    const ANSWER_KEY = {
        b1: "a",
    };

    let resultEl = quizEl.querySelector(".quiz-result");
    if (!resultEl) {
        resultEl = document.createElement("div");
        resultEl.className = "quiz-result";
        resultEl.setAttribute("aria-live", "polite");
        quizEl.appendChild(resultEl);
    }

    let submitBtn = form.querySelector('[type="submit"]');
    if (!submitBtn) {
        submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.textContent = "Submit";
        form.appendChild(submitBtn);
    }

    form.addEventListener("change", (e) => {
        const t = e.target;
        if (t && t.matches('input[type="radio"]')) {
            resultEl.textContent = "";
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let score = 0;
        let total = 0;
        const missing = [];

        for (const [qName, correctValue] of Object.entries(ANSWER_KEY)) {
            total += 1;

            const chosen = form.querySelector(`input[name="${CSS.escape(qName)}"]:checked`);
            if (!chosen) {
                missing.push(qName);
                continue;
            }
            if (chosen.value === correctValue) score += 1;
        }

        if (missing.length) {
            resultEl.textContent = `Please answer all questions before submitting. (Missing: ${missing.join(", ")})`;
            return;
        }

        const percent = Math.round((score / total) * 100);
        resultEl.textContent = `Your score: ${score}/${total} (${percent}%)`;
    });
})();

