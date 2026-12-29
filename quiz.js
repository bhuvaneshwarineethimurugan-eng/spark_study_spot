
const questionBank = {
    "Mathematics": [
        ["What is 25 + 15?", ["30", "40", "45", "50"], 1],
        ["What is 9 × 7?", ["56", "63", "72", "49"], 1],
        ["What is half of 100?", ["25", "40", "50", "60"], 2],
        ["How many sides does a triangle have?", ["2", "3", "4", "5"], 1],
        ["What is 144 ÷ 12?", ["10", "11", "12", "14"], 2],
        ["What is the place value of 5 in 352?", ["5", "50", "500", "5000"], 1],
        ["Which is an even number?", ["13", "17", "21", "28"], 3],
        ["What is 3/4 of 20?", ["10", "12", "15", "18"], 2],
        ["How many degrees are in a right angle?", ["45", "60", "90", "180"], 2],
        ["What is 15 × 4?", ["45", "50", "60", "65"], 2]
    ],

    "Science": [
        ["Which planet is called the Red Planet?", ["Earth", "Mars", "Venus", "Jupiter"], 1],
        ["Which part of a plant absorbs water?", ["Flower", "Leaf", "Root", "Fruit"], 2],
        ["What gas do humans need to breathe?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 0],
        ["What is the boiling point of water at sea level?", ["50°C", "75°C", "100°C", "150°C"], 2],
        ["Which organ pumps blood?", ["Lungs", "Heart", "Brain", "Kidney"], 1],
        ["Which is a natural source of light?", ["Moon", "Mirror", "Sun", "Bulb"], 2],
        ["What is the process by which plants make food?", ["Digestion", "Photosynthesis", "Respiration", "Evaporation"], 1],
        ["Which state of matter has a fixed shape?", ["Solid", "Liquid", "Gas", "Vapour"], 0],
        ["Which sense organ helps us hear?", ["Eye", "Ear", "Nose", "Skin"], 1],
        ["Which force pulls objects towards Earth?", ["Friction", "Magnetism", "Gravity", "Sound"], 2]
    ],

    "English": [
        ["Choose the plural of 'Child'.", ["Childs", "Children", "Childes", "Childrens"], 1],
        ["Choose the opposite of 'Hot'.", ["Warm", "Cold", "Cooler", "Heat"], 1],
        ["Which is a naming word?", ["Run", "Beautiful", "Teacher", "Quickly"], 2],
        ["Choose the correct article: ___ apple.", ["A", "An", "Thee", "No article"], 1],
        ["What is the past tense of 'Go'?", ["Goed", "Gone", "Went", "Going"], 2],
        ["Choose the correct spelling.", ["School", "Skool", "Schol", "Scool"], 0],
        ["Which word is a pronoun?", ["Ravi", "He", "Book", "Play"], 1],
        ["Choose the synonym of 'Happy'.", ["Sad", "Angry", "Joyful", "Tired"], 2],
        ["Which punctuation ends a question?", [".", ",", "?", "!"], 2],
        ["Choose the correct sentence.", ["She are happy.", "She is happy.", "She am happy.", "She be happy."], 1]
    ],

    "Tamil": [
        ["தமிழ் உயிரெழுத்துகள் எத்தனை?", ["10", "12", "18", "216"], 1],
        ["தமிழ் மெய்யெழுத்துகள் எத்தனை?", ["12", "18", "30", "216"], 1],
        ["'அம்மா' என்ற சொல்லில் எத்தனை எழுத்துகள் உள்ளன?", ["2", "3", "4", "5"], 1],
        ["திருக்குறளை இயற்றியவர் யார்?", ["கம்பர்", "திருவள்ளுவர்", "அவ்வையார்", "இளங்கோவடிகள்"], 1],
        ["'மலர்' என்பதன் பன்மை எது?", ["மலர்கள்", "மலரை", "மலரில்", "மலரால்"], 0],
        ["'இரவு' என்பதன் எதிர்ச்சொல் எது?", ["காலை", "பகல்", "மாலை", "நள்ளிரவு"], 1],
        ["தமிழ் எழுத்துகளின் மொத்த எண்ணிக்கை எவ்வளவு?", ["216", "247", " uy", "30"], 1],
        ["'நல்ல' என்பது எத்தகைய சொல்?", ["பெயர்ச்சொல்", "வினைச்சொல்", "பெயரடை", "இடைச்சொல்"], 2],
        ["'ஓடு' என்பது எத்தகைய சொல்?", ["வினைச்சொல்", "பெயர்ச்சொல்", "உரிச்சொல்", "இடைச்சொல்"], 0],
        ["'யாதும் ஊரே யாவரும் கேளிர்' என்று பாடியவர் யார்?", ["கபிலர்", "கணியன் பூங்குன்றனார்", "பாரதியார்", "ஒளவையார்"], 1]
    ],

    "Social Science": [
        ["What is the capital of Tamil Nadu?", ["Madurai", "Chennai", "Trichy", "Coimbatore"], 1],
        ["Which is the largest ocean?", ["Indian", "Atlantic", "Pacific", "Arctic"], 2],
        ["How many days are there in a leap year?", ["365", "366", "364", "360"], 1],
        ["Which planet do we live on?", ["Mars", "Venus", "Earth", "Jupiter"], 2],
        ["What is the direction of sunrise?", ["West", "North", "South", "East"], 3],
        ["Which is a historical monument in Agra?", ["Qutub Minar", "Taj Mahal", "India Gate", "Charminar"], 1],
        ["What is a map used for?", ["Cooking", "Showing places", "Measuring weight", "Telling time"], 1],
        ["Which is a renewable resource?", ["Coal", "Petroleum", "Solar energy", "Natural gas"], 2],
        ["Which is the longest river in India?", ["Ganga", "Yamuna", "Kaveri", "Godavari"], 0],
        ["What is the study of the past called?", ["Geography", "History", "Economics", "Civics"], 1]
    ],

    "General Knowledge": [
        ["How many colours are there in a rainbow?", ["5", "6", "7", "8"], 2],
        ["Which is the national animal of India?", ["Lion", "Tiger", "Elephant", "Peacock"], 1],
        ["How many days are there in a week?", ["5", "6", "7", "8"], 2],
        ["Which is the fastest land animal?", ["Lion", "Horse", "Cheetah", "Deer"], 2],
        ["Which festival is known as the festival of lights?", ["Pongal", "Diwali", "Holi", "Onam"], 1],
        ["How many months are there in a year?", ["10", "11", "12", "13"], 2],
        ["Which is the largest mammal?", ["Elephant", "Blue whale", "Giraffe", "Shark"], 1],
        ["Which instrument is used to measure temperature?", ["Ruler", "Thermometer", "Compass", "Clock"], 1],
        ["Which bird is known for its ability to mimic sounds?", ["Crow", "Parrot", "Sparrow", "Eagle"], 1],
        ["Which is the nearest star to Earth?", ["Sirius", "Sun", "Polaris", "Vega"], 1]
    ]
};

const classSelect = document.getElementById("studentClass");

for (let i = 1; i <= 12; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i + (i === 1 ? "st" : i === 2 ? "nd" : i === 3 ? "rd" : "th") + " Standard";
    classSelect.appendChild(option);
}

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const setup = document.getElementById("setup");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

document.getElementById("startBtn").addEventListener("click", function () {
    const selectedClass = classSelect.value;
    const selectedSubject = document.getElementById("subject").value;

    if (!selectedClass || !selectedSubject) {
        alert("Please select your class and subject!");
        return;
    }

    questions = questionBank[selectedSubject];
    currentQuestion = 0;
    score = 0;

    setup.hidden = true;
    resultBox.hidden = true;
    quizBox.hidden = false;

    showQuestion();
});

function showQuestion() {
    selectedAnswer = null;
    nextBtn.disabled = true;
    nextBtn.textContent =
        currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next Question";

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestion + 1) + " / 10";

    document.getElementById("progressBar").style.width =
        ((currentQuestion + 1) / 10 * 100) + "%";

    questionText.textContent = q[0];
    optionsBox.innerHTML = "";

    q[1].forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.className = "option-btn";

        button.addEventListener("click", function () {
            selectedAnswer = index;

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            nextBtn.disabled = false;
        });

        optionsBox.appendChild(button);
    });
}

nextBtn.addEventListener("click", function () {
    if (selectedAnswer === null) return;

    if (selectedAnswer === questions[currentQuestion][2]) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizBox.hidden = true;
    resultBox.hidden = false;

    const percentage = score * 10;

    document.getElementById("resultText").textContent =
        score + " / 10 Marks (" + percentage + "%)";

    let feedback = "Keep practising! You can improve!";
    if (score >= 9) {
        feedback = "Excellent! Outstanding performance! 🌟";
    } else if (score >= 7) {
        feedback = "Very good! Keep it up! 👏";
    } else if (score >= 5) {
        feedback = "Good effort! Practise more! 💪";
    }

    document.getElementById("feedbackText").textContent = feedback;
}

document.getElementById("retryBtn").addEventListener("click", function () {
    resultBox.hidden = true;
    setup.hidden = false;
});

document.getElementById("homeBtn").addEventListener("click", function () {
    window.location.href = "index.html";
});
