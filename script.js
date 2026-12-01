
// ==========================================
// TIME TRAVEL KAZAKHSTAN
// ==========================================


// 1. ҚАЛАЛАР ТУРАЛЫ АҚПАРАТ

const cities = {
    otrar: {
        name: "Отырар",
        image: "images/otrar3.jpeg",
        kk: "Отырар — Ұлы Жібек жолының бойында орналасқан көне қала. Орта ғасырларда ол ғылым, білім және сауда орталығы ретінде танылды. Қала Әбу Насыр әл-Фараби есімімен тығыз байланысты.",
        ru: "Отрар — древний город на Великом Шёлковом пути. В Средние века он был центром науки, образования и торговли. Город тесно связан с именем Абу Насра аль-Фараби.",
        en: "Otrar is an ancient city on the Great Silk Road. In the Middle Ages, it was a center of science, education and trade. The city is closely associated with Al-Farabi.",
        map: "https://www.google.com/maps/search/?api=1&query=Otrar+Kazakhstan"
    },

    sauran: {
        name: "Сауран",
        image: "images/sauran.jpeg",
        kk: "Сауран — ортағасырлық Қазақстанның маңызды қалаларының бірі. Ол қорғаныс қабырғаларымен, тарихи құрылыстарымен және Ұлы Жібек жолындағы орналасуымен ерекшеленеді.",
        ru: "Сауран — один из важных городов средневекового Казахстана. Он известен оборонительными стенами, историческими сооружениями и расположением на Великом Шёлковом пути.",
        en: "Sauran was an important medieval city in Kazakhstan. It is known for its defensive walls, historical structures and location on the Great Silk Road.",
        map: "https://www.google.com/maps/search/?api=1&query=Sauran+Kazakhstan"
    },

    turkistan: {
        name: "Түркістан",
        image: "images/turkistan.jpeg",
        kk: "Түркістан — Қазақстанның рухани және тарихи орталықтарының бірі. Қаладағы Қожа Ахмет Ясауи кесенесі — әлемге танымал тарихи-мәдени мұра нысаны.",
        ru: "Туркестан — один из духовных и исторических центров Казахстана. Мавзолей Ходжи Ахмеда Ясави является известным историко-культурным памятником.",
        en: "Turkistan is one of Kazakhstan's spiritual and historical centers. The Mausoleum of Khoja Ahmed Yasawi is a famous historical and cultural monument.",
        map: "https://www.google.com/maps/search/?api=1&query=Turkistan+Kazakhstan"
    },

    taraz: {
        name: "Тараз",
        image: "images/taraz.jpeg",
        kk: "Тараз — Қазақстандағы көне қалалардың бірі. Ол Ұлы Жібек жолы бойында орналасып, сауда, қолөнер және мәдени байланыстардың дамуына ықпал еткен.",
        ru: "Тараз — один из древнейших городов Казахстана. Он находился на Великом Шёлковом пути и способствовал развитию торговли, ремёсел и культурных связей.",
        en: "Taraz is one of the oldest cities in Kazakhstan. Located on the Great Silk Road, it contributed to the development of trade, crafts and cultural connections.",
        map: "https://www.google.com/maps/search/?api=1&query=Taraz+Kazakhstan"
    }
};


// 2. ҮШ ТІЛДІҢ МӘТІНДЕРІ

let currentLanguage = "kk";

const translations = {
    kk: {
        navHome: "Басты бет",
        navCities: "Қалалар",
        navMap: "Карта",
        navAudio: "Аудиогид",
        navQuiz: "Викторина",
        navPassport: "Паспорт",
        heroTitle: "Қазақстанның көне қалаларына саяхат",
        heroText: "Ұлы Жібек жолының тарихын танып, өткенге саяхат жасаңыз.",
        heroButton: "Саяхатты бастау",
        aboutTitle: "Біздің жоба туралы",
        aboutText: "TIME TRAVEL KAZAKHSTAN — Қазақстанның тарихи қалаларын цифрлық форматта таныстыратын туристік платформа. Мұнда тарихи ақпарат, аудиогид, викторина және туристік маршрут біріктірілген.",
        citiesTitle: "Қазақстанның көне қалалары",
        otrarShort: "Ғылым мен мәдениеттің көне орталығы",
        sauranShort: "Ортағасырлық қорғанды қала",
        turkistanShort: "Қазақстанның рухани орталығы",
        tarazShort: "Ұлы Жібек жолының көне қаласы",
        more: "Толығырақ",
        mapTitle: "Ұлы Жібек жолының туристік маршруты",
        mapText: "Тарихи қалалар мен мәдени мұра нысандарын біріктіретін маршрут.",
        routeTitle: "Маршрут нысандары",
        openRoute: "Маршрутты Google Maps-та ашу ↗",
        mapHint: "Толық маршрутты Google Maps арқылы көріңіз.",
        viewMap: "Картаны көру",
        audioTitle: "🎧 Аудиогид",
        audioText: "Қаланы таңдап, оның тарихын тыңдаңыз.",
        listen: "▶ Тыңдау",
        stop: "■ Тоқтату",
        quizTitle: "🧠 Тарихи викторина",
        quizText: "Қазақстанның көне қалалары туралы біліміңізді тексеріңіз.",
        next: "Келесі сұрақ",
        passportTitle: "🎫 Виртуалды туристік паспорт",
        passportText: "Әр қаламен танысып, паспортыңызға белгі жинаңыз.",
        passportProgressText: "Сіздің саяхат жетістігіңіз:",
        footerText: "Тарихты таны — саяхатты баста!"
    },

    ru: {
        navHome: "Главная",
        navCities: "Города",
        navMap: "Карта",
        navAudio: "Аудиогид",
        navQuiz: "Викторина",
        navPassport: "Паспорт",
        heroTitle: "Путешествие по древним городам Казахстана",
        heroText: "Откройте историю Великого Шёлкового пути и отправьтесь в прошлое.",
        heroButton: "Начать путешествие",
        aboutTitle: "О нашем проекте",
        aboutText: "TIME TRAVEL KAZAKHSTAN — туристическая платформа, знакомящая с историческими городами Казахстана в цифровом формате. Здесь объединены историческая информация, аудиогид, викторина и туристический маршрут.",
        citiesTitle: "Древние города Казахстана",
        otrarShort: "Древний центр науки и культуры",
        sauranShort: "Средневековый укреплённый город",
        turkistanShort: "Духовный центр Казахстана",
        tarazShort: "Древний город Великого Шёлкового пути",
        more: "Подробнее",
        mapTitle: "Туристический маршрут Великого Шёлкового пути",
        mapText: "Маршрут объединяет исторические города и объекты культурного наследия.",
        routeTitle: "Объекты маршрута",
        openRoute: "Открыть маршрут в Google Maps ↗",
        mapHint: "Посмотрите полный маршрут в Google Maps.",
        viewMap: "Открыть карту",
        audioTitle: "🎧 Аудиогид",
        audioText: "Выберите город и прослушайте его историю.",
        listen: "▶ Слушать",
        stop: "■ Остановить",
        quizTitle: "🧠 Историческая викторина",
        quizText: "Проверьте свои знания о древних городах Казахстана.",
        next: "Следующий вопрос",
        passportTitle: "🎫 Виртуальный туристический паспорт",
        passportText: "Знакомьтесь с городами и собирайте отметки в паспорте.",
        passportProgressText: "Ваши достижения в путешествии:",
        footerText: "Узнавай историю — начинай путешествие!"
    },

    en: {
        navHome: "Home",
        navCities: "Cities",
        navMap: "Map",
        navAudio: "Audio guide",
        navQuiz: "Quiz",
        navPassport: "Passport",
        heroTitle: "Travel through the ancient cities of Kazakhstan",
        heroText: "Discover the history of the Great Silk Road and travel into the past.",
        heroButton: "Start your journey",
        aboutTitle: "About our project",
        aboutText: "TIME TRAVEL KAZAKHSTAN is a digital tourism platform introducing the historical cities of Kazakhstan. It combines historical information, an audio guide, a quiz and a tourist route.",
        citiesTitle: "Ancient cities of Kazakhstan",
        otrarShort: "An ancient center of science and culture",
        sauranShort: "A medieval fortified city",
        turkistanShort: "The spiritual center of Kazakhstan",
        tarazShort: "An ancient city on the Great Silk Road",
        more: "Learn more",
        mapTitle: "Great Silk Road tourist route",
        mapText: "A route connecting historical cities and cultural heritage sites.",
        routeTitle: "Route destinations",
        openRoute: "Open route in Google Maps ↗",
        mapHint: "Explore the full route in Google Maps.",
        viewMap: "View map",
        audioTitle: "🎧 Audio guide",
        audioText: "Choose a city and listen to its history.",
        listen: "▶ Listen",
        stop: "■ Stop",
        quizTitle: "🧠 History quiz",
        quizText: "Test your knowledge of the ancient cities of Kazakhstan.",
        next: "Next question",
        passportTitle: "🎫 Virtual tourist passport",
        passportText: "Discover each city and collect stamps in your passport.",
        passportProgressText: "Your travel achievements:",
        footerText: "Discover history — start your journey!"
    }
};


// 3. ТІЛДІ АУЫСТЫРУ

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    // Ашық виртуалды турдың мәтінін жаңарту
    const cityDetails = document.getElementById("cityDetails");

    if (cityDetails && cityDetails.style.display !== "none") {
        const title = document.querySelector(".virtual-tour-info h2");

        if (title) {
            const cityId = Object.keys(cities).find(
                id => cities[id].name === title.textContent
            );

            if (cityId) {
                document.querySelector(".virtual-tour-info p").textContent =
                    cities[cityId][currentLanguage];
            }
        }
    }

    showQuestion();
}


// 4. ВИРТУАЛДЫ ТУР

function openCity(cityId) {
    const city = cities[cityId];

    if (!city) return;

    const cityContent = document.getElementById("cityContent");
    const cityDetails = document.getElementById("cityDetails");

    if (!cityContent || !cityDetails) return;

    cityContent.innerHTML = `
        <div class="virtual-tour">

            <img src="${city.image}" alt="${city.name}"
                 onerror="this.alt='Сурет табылмады';">

            <div class="virtual-tour-info">

                <span class="tour-label">
                    TIME TRAVEL EXPERIENCE
                </span>

                <h2>${city.name}</h2>

                <p>${city[currentLanguage]}</p>

                <a href="${city.map}"
                   target="_blank"
                   rel="noopener noreferrer">
                   📍 Google Maps-та көру
                </a>

            </div>
        </div>
    `;

    cityDetails.style.display = "block";

    cityDetails.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    addStamp(cityId);
}


// 5. ВИРТУАЛДЫ ТУРИСТІК ПАСПОРТ

function addStamp(cityId) {
    const stamp = document.getElementById("stamp-" + cityId);

    if (stamp && cities[cityId]) {
        stamp.classList.add("completed");
        stamp.textContent = "✓ " + cities[cityId].name;
    }

    updateProgress();
    savePassport();
}


function updateProgress() {
    const completed = document.querySelectorAll(".stamp.completed").length;
    const progress = document.getElementById("passportProgress");

    if (progress) {
        progress.textContent = completed + " / 4";
    }
}


function savePassport() {
    const completed = [];

    document.querySelectorAll(".stamp.completed").forEach(stamp => {
        completed.push(stamp.id);
    });

    try {
        localStorage.setItem(
            "timeTravelPassport",
            JSON.stringify(completed)
        );
    } catch (error) {
        console.warn("Паспортты сақтау мүмкін болмады:", error);
    }
}


function loadPassport() {
    let saved = [];

    try {
        saved = JSON.parse(
            localStorage.getItem("timeTravelPassport") || "[]"
        );
    } catch (error) {
        console.warn("Паспорт деректерін оқу мүмкін болмады:", error);
    }

    saved.forEach(id => {
        const stamp = document.getElementById(id);

        if (stamp) {
            const cityId = id.replace("stamp-", "");

            if (cities[cityId]) {
                stamp.classList.add("completed");
                stamp.textContent = "✓ " + cities[cityId].name;
            }
        }
    });

    updateProgress();
}


// 6. АУДИОГИД

function playAudio() {
    const audioSelect = document.getElementById("audioCity");

    if (!audioSelect) return;

    const cityId = audioSelect.value;
    const city = cities[cityId];

    if (!city) return;

    if (!("speechSynthesis" in window)) {
        alert("Бұл браузерде аудиогид қолжетімді емес.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        city[currentLanguage]
    );

    speech.lang =
        currentLanguage === "kk" ? "kk-KZ" :
        currentLanguage === "ru" ? "ru-RU" :
        "en-US";

    speech.rate = 0.9;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


function stopAudio() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}


// 7. ВИКТОРИНА

const questions = [
    {
        question: "Отырар қаласы қай өңірде орналасқан?",
        answers: ["Түркістан облысы", "Алматы облысы", "Ақмола облысы", "Жамбыл облысы"],
        correct: 0
    },
    {
        question: "Отырар қаласы тарихта несімен танымал?",
        answers: ["Теңіз порты", "Ұлы Жібек жолындағы сауда орталығы", "Тау шаңғысы орталығы", "Әскери әуежай"],
        correct: 1
    },
    {
        question: "Әбу Насыр әл-Фараби қай қаламен байланысты?",
        answers: ["Тараз", "Сауран", "Отырар", "Сайрам"],
        correct: 2
    },
    {
        question: "Сауран қаласы қандай тарихи нысан?",
        answers: ["Ортағасырлық қала орны", "Қазіргі әуежай", "Теңіз порты", "Қазіргі сауда орталығы"],
        correct: 0
    },
    {
        question: "Қожа Ахмет Ясауи кесенесі қай қалада орналасқан?",
        answers: ["Отырар", "Түркістан", "Тараз", "Сауран"],
        correct: 1
    },
    {
        question: "Тараз қаласының тарихы қандай кезеңдермен байланысты?",
        answers: ["Тек қазіргі кезең", "Орта ғасырлар және Ұлы Жібек жолы", "Тек ХХІ ғасыр", "Теңіз өркениеті"],
        correct: 1
    },
    {
        question: "Ұлы Жібек жолының негізгі қызметі қандай болды?",
        answers: ["Тек әскери жорықтар", "Тек егіншілік", "Сауда және мәдени байланыс", "Тек құрылыс"],
        correct: 2
    },
    {
        question: "Отырар кітапханасы туралы аңыздар нені көрсетеді?",
        answers: ["Қаланың ғылыми-мәдени маңызын", "Қаланың теңізде орналасқанын", "Қаланың жаңа екенін", "Қаланың орман болғанын"],
        correct: 0
    },
    {
        question: "Ортағасырлық қалалардың туризмдегі маңызы неде?",
        answers: ["Тек ойын-сауық", "Тарих пен мәдениетті таныстыру", "Тек сауда жасау", "Тек спорт өткізу"],
        correct: 1
    },
    {
        question: "Ұлы Жібек жолы қандай аймақтарды байланыстырды?",
        answers: ["Тек Қазақстанды", "Еуропа мен Азияны", "Тек Африканы", "Тек Американы"],
        correct: 1
    }
];


let currentQuestion = 0;
let score = 0;
let quizFinished = false;
let answerSelected = false;


function showQuestion() {
    const questionElement = document.getElementById("question");
    const answersBlock = document.getElementById("answers");
    const resultElement = document.getElementById("quizResult");
    const progressElement = document.getElementById("quizProgress");
    const scoreElement = document.getElementById("quizScore");

    if (!questionElement || !answersBlock || !resultElement) return;

    if (currentQuestion >= questions.length) {
        finishQuiz();
        return;
    }

    const q = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${q.question}`;

    answersBlock.innerHTML = "";
    resultElement.textContent = "";

    answerSelected = false;
    quizFinished = false;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";
        button.type = "button";

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersBlock.appendChild(button);
    });

    if (progressElement) {
        progressElement.textContent =
            `Сұрақ ${currentQuestion + 1} / ${questions.length}`;
    }

    if (scoreElement) {
        scoreElement.textContent = `Ұпай: ${score}`;
    }

    const nextButton = document.getElementById("nextButton");

    if (nextButton) {
        nextButton.textContent =
            translations[currentLanguage].next;
    }
}


function checkAnswer(selected) {
    if (answerSelected || quizFinished) return;

    answerSelected = true;

    const correct = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll("#answers button");
    const resultElement = document.getElementById("quizResult");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correct) {
            button.classList.add("correct-answer");
        }

        if (index === selected && selected !== correct) {
            button.classList.add("wrong-answer");
        }
    });

    if (selected === correct) {
        score++;

        if (resultElement) {
            resultElement.textContent = "✓ Дұрыс жауап! +1 ұпай";
        }
    } else {
        if (resultElement) {
            resultElement.textContent =
                "✗ Қате жауап. Дұрыс жауап: " +
                questions[currentQuestion].answers[correct];
        }
    }

    const scoreElement = document.getElementById("quizScore");

    if (scoreElement) {
        scoreElement.textContent = `Ұпай: ${score}`;
    }
}


function nextQuestion() {
    if (quizFinished) {
        restartQuiz();
        return;
    }

    if (!answerSelected) {
        const resultElement = document.getElementById("quizResult");

        if (resultElement) {
            resultElement.textContent =
                "Алдымен жауап нұсқаларының бірін таңдаңыз!";
        }

        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}


function finishQuiz() {
    quizFinished = true;

    const questionElement = document.getElementById("question");
    const answersBlock = document.getElementById("answers");
    const resultElement = document.getElementById("quizResult");
    const progressElement = document.getElementById("quizProgress");
    const scoreElement = document.getElementById("quizScore");
    const nextButton = document.getElementById("nextButton");

    if (questionElement) {
        questionElement.textContent = "Викторина аяқталды!";
    }

    if (answersBlock) {
        answersBlock.innerHTML = "";
    }

    const percent = Math.round(
        (score / questions.length) * 100
    );

    if (resultElement) {
        resultElement.innerHTML =
            `Сенің нәтижең: ${score} / ${questions.length}<br>` +
            `Дұрыс жауаптар: ${percent}%<br>` +
            (
                percent >= 80
                    ? "🏆 Құттықтаймыз! Сен тарих білгірісің!"
                    : "Жақсы нәтиже! Тағы да қайталап көр!"
            );
    }

    if (progressElement) {
        progressElement.textContent = "Викторина аяқталды";
    }

    if (scoreElement) {
        scoreElement.textContent = `Қорытынды ұпай: ${score}`;
    }

    if (nextButton) {
        nextButton.textContent = "Қайта бастау";
    }
}


function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    quizFinished = false;
    answerSelected = false;

    showQuestion();
}


// 8. САЙТТЫ ІСКЕ ҚОСУ

document.addEventListener("DOMContentLoaded", function() {

    // Тілді ауыстыру
    const languageSelect =
        document.getElementById("languageSelect");

    if (languageSelect) {
        languageSelect.addEventListener("change", function() {
            changeLanguage(this.value);
        });
    }

    // Паспорттағы белгілерді жүктеу
    loadPassport();

    // Викторинаны іске қосу
    showQuestion();

});
function updateProgress() {
    const completed = document.querySelectorAll(".stamp.completed").length;

    const progress = document.getElementById("passportProgress");
    const reward = document.getElementById("passportReward");

    if (progress) {
        progress.textContent = completed + " / 4";
    }

    if (reward) {
        reward.style.display = completed === 4 ? "block" : "none";
    }
}
function showCertificate() {
    const completed = document.querySelectorAll(".stamp.completed").length;

    if (completed < 4) {
        alert("Алдымен 4 қаланың мөрін жинаңыз!");
        return;
    }

    const certificate = window.open("", "_blank");

    certificate.document.write(`
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <title>Сертификат туриста</title>
            <style>
                body {
                    background: #071B35;
                    font-family: Georgia, serif;
                    text-align: center;
                    padding: 40px;
                }
                .certificate {
                    background: #fff8e7;
                    color: #071B35;
                    border: 10px double #c49a42;
                    padding: 50px 25px;
                    max-width: 750px;
                    margin: auto;
                }
                h1 { color: #a77b24; font-size: 38px; }
                h2 { font-size: 30px; }
                p { font-size: 19px; }
                button {
                    margin: 25px;
                    padding: 12px 25px;
                    background: #c49a42;
                    border: none;
                    cursor: pointer;
                    font-size: 16px;
                }
                @media print {
                    button { display: none; }
                    body { background: white; padding: 0; }
                }
            </style>
        </head>
        <body>
            <div class="certificate">
                <h1>TIME TRAVEL KAZAKHSTAN</h1>
                <h2>СЕРТИФИКАТ ТУРИСТА</h2>
                <p>Настоящий сертификат подтверждает, что</p>
                <h2>Турист-исследователь</h2>
                <p>успешно завершил виртуальное путешествие</p>
                <p>по древним городам Казахстана:</p>
                <h3>Отырар • Сауран • Түркістан • Тараз</h3>
                <p>Собраны все 4 памятные печати!</p>
                <h2>🏆 ИСТОРИЧЕСКИЙ ИССЛЕДОВАТЕЛЬ</h2>
                <p>Дата: ${new Date().toLocaleDateString("ru-RU")}</p>
                <button onclick="window.print()">Распечатать / Сохранить PDF</button>
            </div>
        </body>
        </html>
    `);

    certificate.document.close();
}