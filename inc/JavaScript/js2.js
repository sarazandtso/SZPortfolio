
window.addEventListener("DOMContentLoaded", loadpage);
function loadpage() {
    setupDarkMode();
    setupGreeting();
    setupDate();
    startLiveTimer();
    setupCalculator();
    setupJQueryEffects();
    loadWeather();
}
function setupDarkMode() {
    window.swithToDarkMode = function () {
        document.body.classList.toggle("dark-mode");
    };
}
function setupGreeting() {
    const hour = new Date().getHours();
    let greetingContent = hour < 18 ? "Hi! Good day!" : "Hi! Good evening";

    document.getElementById("greeting-id").innerHTML =
        '<i class="fa-solid fa-wand-sparkles"></i> ' + greetingContent;
}
function setupDate() {
    document.addEventListener("dblclick", function () {
        const presentDate = new Date().toLocaleDateString();
        document.getElementById("time-button").innerHTML = "Today is: " + presentDate;
    });
}
//timer
function startLiveTimer() {
    function updateTimer() {
        let course = new Date("March 30, 2026 13:30:00").getTime();
        let now = new Date().getTime();
        let diff = course - now;

        if (diff <= 0) {
            document.getElementById("timer").innerHTML =
                "The course has already started!";
            return;
        }
        let d = Math.floor(diff / 86400000);
        let h = Math.floor((diff % 86400000) / 3600000);
        let m = Math.floor((diff % 3600000) / 60000);
        let s = Math.floor((diff % 60000) / 1000);

        document.getElementById("timer").innerHTML =
            `${d}d ${h}h ${m}m ${s}s remaining...`;
    }
    updateTimer();
    setInterval(updateTimer, 1000);
}
//calculator
function setupCalculator() {
    const btn = document.getElementById("addbtn");
    const zahl1 = document.getElementById("zahl1");
    const zahl2 = document.getElementById("zahl2");
    const operator = document.getElementById("operator");
    const ergebnis = document.getElementById("ergebnis");

    btn.addEventListener("click", function () {
        const a = Number(zahl1.value);
        const b = Number(zahl2.value);
        const op = operator.value;

        let result;
        switch (op) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                if (b === 0) {
                    ergebnis.innerHTML = "<i class=\"fa-solid fa-infinity\"></i>";
                    return;
                }
                result = a / b;
        }
        ergebnis.innerText = "Ergebnis: " + result;
    });
}
setupCalculator();
//jQuery
function setupJQueryEffects() {
    // Title H2
    $("h2").on({
        mouseenter: function () {
            $(this).css("background-color", "#A1A1A1");
        },
        mouseleave: function () {
            $(this).css("background-color", "#DBDBDB");
        },
        click: function () {
            $(this).css("background-color", "#CF7E4C");
        }
    });
    //footerBild
    $("#scaMemberImgId").on("click", function () {
        $(this).hide(2000);
    });
    //aside
    $("#hide").click(function () {
        $("#aside-id").hide(2000);
    });
    $("#show").click(function () {
        $("#aside-id").show(2000);
    });
    //skillsListe
    $("#h2SkillsId").click(function () {
        for (let i = 1; i <= 10; i++) {
            $(`#LGI${i}`).fadeIn(800 + i * 200);
        }
    });
}
//weather
function loadWeather() {
    const apiKey = "1523da1408e0fbdb683eaf178de3ed04";
    const city = "Vienna";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(r => r.json())
        .then(data => {
            document.getElementById("wetter").innerText =
                `In ${data.name} it is ${data.main.temp}°C and ${data.weather[0].description}`;
        })
        .catch(e => {
            console.error("Fehler:", e);
            document.getElementById("wetter").innerText =
                "Weather could not be loaded.";
        });
}