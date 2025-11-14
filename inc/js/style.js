//darkMode
function swithToDarkMode() {
    document.body.classList.toggle("dark-mode");
}

//hi
const hour = new Date().getHours();
let greetingContent;
if (hour < 18) {
    greetingContent = "Hi! Good day!";
} else {
    greetingContent = "Hi! Good evening";
}
document.getElementById("greeting-id").innerHTML
    = '<i class="fa-solid fa-wand-sparkles"></i> ' + greetingContent;

//date
const presentDate = new Date();
const present = presentDate.toLocaleDateString();
document.addEventListener("dblclick", showdate);
function showdate() {
    document.getElementById("time-button").innerHTML = 'Today is: ' + present;
}

//Timer
let course = new Date("March 30, 2026 13:30:00").getTime();
let now = new Date().getTime();
let diff = course - now;

if (diff <= 0) {
    document.getElementById("timer").innerHTML = "The course has already started!";
} else {
    let d = Math.floor(diff / 86400000);
    let h = Math.floor((diff % 86400000) / (3600000));
    let m = Math.floor((diff % (3600000)) / (60000));
    let s = Math.floor((diff % (60000)) / 1000);

    document.getElementById("timer").innerHTML =
        d + "d " + h + "h " + m + "m " + s + "s remaining...";
}

//taschenrechner
document.getElementById("addbtn").addEventListener("click", function() {
    let a = Number(document.getElementById("zahl1").value);
    let b = Number(document.getElementById("zahl2").value);
    let summe = a + b;
    document.getElementById("ergebnis").innerText = "Ergebnis: " + summe;
});

//wetter
const apiKey = "1523da1408e0fbdb683eaf178de3ed04\n";
const city = "Vienna";

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(r => r.json())
    .then(data => {
        document.getElementById("wetter").innerText =
            `In ${data.name} it is ${data.main.temp}°C and ${data.weather[0].description}`;
    })
    .catch(e => {
        console.error("Fehler:", e);
        document.getElementById("wetter").innerText = "Weather could not be loaded.";
    });

//jquery
//titleH2
$(document).ready(function(){
    $("h2").on({
        mouseenter: function(){
            $(this).css("background-color", "#DBDBDB");
        },
        mouseleave: function(){
            $(this).css("background-color", "#A1A1A1");
        },
        click: function(){
            $(this).css("background-color", "#C2ACAC");
        }
    });
});

//footerImg
$(document).ready(function(){
    $("#scaMemberImgId").on("click", function(){
        $(this).hide(4000);
    });
});



/*// Kaffee-Quiz Fragen
const questions = [
    { q: "Welches Land ist der größte Kaffeeproduzent der Welt?", a: ["Brasilien","Vietnam","Kolumbien"], correct: "Brasilien" },
    { q: "Welche Kaffeeart enthält am meisten Koffein?", a: ["Espresso","Arabica","Robusta"], correct: "Robusta" }
];
let current = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const scoreEl = document.getElementById('score');

function showQuestion() {
    questionEl.textContent = questions[current].q;
    answersEl.innerHTML = "";
    questions[current].a.forEach(ans => {
        const btn = document.createElement('button');
        btn.textContent = ans; // Text setzen
        btn.onclick = function() {
            if(ans === questions[current].correct) score++;
            current++;
            if(current < questions.length) showQuestion();
            else showScore();
        }
        answersEl.appendChild(btn);
    });
}

function showScore() {
    questionEl.textContent = "Quiz Finished!";
    answersEl.innerHTML = "";
    scoreEl.textContent = `Score: ${score} / ${questions.length}`;
}

// Quiz starten
showQuestion();*/


/* //Liste
const listItems = document.querySelectorAll('.list-group-item');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    items.forEach((listItem, index) => {
        const itemTop = item.getBoundingClientRect().top;

        if(itemTop < windowHeight - 50 && !item.classList.contains('show')) {
            setTimeout(() => {
                item.classList.add('show');
            }, index * 500);
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);*/