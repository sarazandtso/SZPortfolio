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

//jquery
//titleH2
$(document).ready(function(){
    $("h2").on({
        mouseenter: function(){
            $(this).css("background-color", "#A1A1A1");
        },
        mouseleave: function(){
            $(this).css("background-color", "#DBDBDB");
        },
        click: function(){
            $(this).css("background-color", "#CF7E4C");
        }
    });
});
//footerImg
$(document).ready(function(){
    $("#scaMemberImgId").on("click", function(){
        $(this).hide(2000);
    });
});

//aside
$(document).ready(function(){
    $("#hide").click(function(){
        $("#aside-id").hide(2000);
    });
    $("#show").click(function(){
        $("#aside-id").show(2000);
    });
});

//liste
$(document).ready(function(){
    $("#h2SkillsId").click(function(){
        $("#LGI1").fadeIn(1000);
        $("#LGI2").fadeIn(1200);
        $("#LGI3").fadeIn(1400);
        $("#LGI4").fadeIn(1600);
        $("#LGI5").fadeIn(1800);
        $("#LGI6").fadeIn(2000);
        $("#LGI7").fadeIn(2200);
        $("#LGI8").fadeIn(2400);
        $("#LGI9").fadeIn(2800);
        $("#LGI10").fadeIn(3000);
    });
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