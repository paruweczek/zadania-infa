var witam, quiz, label_a, label_b, label_c, label_d;
var nr_pytania, tresc, bback, bnext, bcheck;
var div_check, wynik = 0;
var wybrane_odpowiedzi = [];
var nr_pytania = 0;
var pytania = [
    "Co oznacza skrót CPU?",
    "Który system operacyjny jest oparty na jądrze Linux?",
    "Co przedstawiono na zdjęciu?",
    "Ile wynosi 1 kilobajt w tradycyjnym przeliczeniu informatycznym?",
    "Do czego służy język HTML?",
    "Który z tych języków jest językiem kompilowanym?",
    "Jakie urządzenie przedstawiono na zdjęciu?",
    "Co oznacza skrót RAM?",
    "Który protokół jest używany do bezpiecznego przeglądania stron internetowych?",
    "Jak nazywa się adres identyfikujący urządzenie w sieci lokalnej lub internecie?",
    "Które rozszerzenie jest typowe dla pliku wykonywalnego Windows?",
    "Jakie złącze przedstawiono na zdjęciu?",
    "Do czego służy funkcja git commit?",
    "Która liczba jest zapisana w systemie binarnym?",
    "Co oznacza skrót SSD?",
    "Co przedstawiono na zdjęciu?",
    "Który z tych elementów odpowiada za renderowanie grafiki?",
    "Jak nazywa się błąd w programie, który powoduje nieprawidłowe działanie?",
    "Jakie urządzenie przedstawiono na zdjęciu?",
    "Który język służy głównie do stylowania stron internetowych?"
];
var odpowiedzi = [
    ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Process Data"],
    ["Windows", "Ubuntu", "macOS", "iOS"],
    ["Procesor", "Pamięć RAM", "Dysk SSD", "Karta graficzna"],
    ["100 bajtów", "512 bajtów", "1024 bajty", "2048 bajtów"],
    ["Do tworzenia struktury stron internetowych", "Do zarządzania bazami danych", "Do montowania filmów", "Do kompresowania plików"],
    ["HTML", "CSS", "C++", "SQL"],
    ["Router", "Monitor", "Klawiatura", "Drukarka"],
    ["Random Access Memory", "Read And Memory", "Rapid Active Module", "Random Application Mode"],
    ["FTP", "HTTP", "HTTPS", "SMTP"],
    ["Adres IP", "Adres URL", "MAC system", "DNS"],
    [".jpg", ".mp3", ".exe", ".txt"],
    ["USB-C", "HDMI", "RJ-45", "DisplayPort"],
    ["Zapisuje zmiany w repozytorium", "Usuwa repozytorium", "Uruchamia program", "Instaluje bibliotekę"],
    ["10201", "10110", "12001", "21010"],
    ["Solid State Drive", "System Storage Device", "Serial System Disk", "Secure Storage Data"],
    ["Płytę główną", "Kartę sieciową", "Zasilacz", "Procesor"],
    ["Procesor", "Karta graficzna", "Dysk HDD", "Zasilacz"],
    ["Bug", "Loop", "String", "Array"],
    ["Modem", "Router", "Switch", "Access Point"],
    ["JavaScript", "Python", "CSS", "C"]
];

var odpowiedzi_zdjecia = [
    false, 
    false, 
    true,  
    false, 
    false, 
    false, 
    true,  
    false, 
    false, 
    false, 
    false, 
    true,  
    false, 
    false, 
    false, 
    true,  
    false, 
    false, 
    true,  
    false  
];
var poprawne = [
    1, 2, 1, 3, 1,
    3, 1, 1, 3, 1,
    3, 1, 1, 2, 1,
    1, 2, 1, 3, 3
];

var zdjecia = [
    null,
    null,
    "img/cpu.jpg",
    null,
    null,
    null,
    "img/router.jpg",
    null,
    null,
    null,
    null,
    "img/usb.jpg",
    null,
    null,
    null,
    "img/plyta.jpg",
    null,
    null,
    "img/switch.jpg",
    null
];
function zapisz_odpowiedz(){
    if (document.getElementById("odp-a").checked == true){
        wybrane_odpowiedzi[nr_pytania] = 1;
    }else if (document.getElementById("odp-b").checked == true){
        wybrane_odpowiedzi[nr_pytania] = 2;
    }else if (document.getElementById("odp-c").checked == true){
        wybrane_odpowiedzi[nr_pytania] = 3;
    }else if (document.getElementById("odp-d").checked == true){
        wybrane_odpowiedzi[nr_pytania] = 4;
    } else {
        wybrane_odpowiedzi[nr_pytania]=0;
    }
}

function wyswietl_pytanie(){
    document.getElementById("tresc").innerHTML = pytania[nr_pytania];
    document.getElementById("label_a").innerHTML = odpowiedzi[nr_pytania][0];
    document.getElementById("label_b").innerHTML = odpowiedzi[nr_pytania][1];
    document.getElementById("label_c").innerHTML = odpowiedzi[nr_pytania][2];
    document.getElementById("label_d").innerHTML = odpowiedzi[nr_pytania][3];

    document.getElementById("odp-a").checked = false;
    document.getElementById("odp-b").checked = false;
    document.getElementById("odp-c").checked = false;
    document.getElementById("odp-d").checked = false;

    if(wybrane_odpowiedzi[nr_pytania] == 1){
        document.getElementById("odp-a").checked = true;
    }else if(wybrane_odpowiedzi[nr_pytania] == 2){
        document.getElementById("odp-b").checked = true;
    }else if(wybrane_odpowiedzi[nr_pytania] == 3){
        document.getElementById("odp-c").checked = true;
    }else if(wybrane_odpowiedzi[nr_pytania] == 4){
        document.getElementById("odp-d").checked = true;
    }

    if (zdjecia[nr_pytania] != null) {
        document.getElementById("zdjecie").src = zdjecia[nr_pytania];
        document.getElementById("zdjecie").style.display = "block";
    } else {
        document.getElementById("zdjecie").style.display = "none";
    }

    if(nr_pytania == 0) document.getElementById("back").disabled = true;
    else document.getElementById("back").disabled = false;

    if(nr_pytania == 19) document.getElementById("next").disabled = true;
    else document.getElementById("next").disabled = false;

    if(nr_pytania == 19) document.getElementById("check").disabled = false;
    else document.getElementById("check").disabled = true;


}


function start(){
    document.getElementById("witam").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    nr_pytania = 0;
    wybrane_odpowiedzi = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    wyswietl_pytanie();
}
function pyt_next() {
    zapisz_odpowiedz();
    if (nr_pytania < 19) {
        nr_pytania++;
        wyswietl_pytanie();
    }
}
function pyt_back() {
    zapisz_odpowiedz();
    if (nr_pytania > 0) {
        nr_pytania--;
        wyswietl_pytanie();
    }
}
function pyt_check() {
    zapisz_odpowiedz();
    wynik = 0;
    wybrane_odpowiedzi.forEach(function(x, index) {
        if (x == poprawne[index]) {
            wynik++;
        }
    });
    
    document.getElementById("jak_mam_to_nazwac_jezu_chyste").innerHTML = "Gratulacje, twój wynik to: " + wynik + "/20";
    zapisz_wynik(wynik);
    document.getElementById("check").disabled = true;
    document.getElementById("div_check").style.display = "block";
    document.getElementById("restart").style.display = "inline";
}
function restart_quizu(){
    window.location.reload();
}


window.addEventListener("load", function() {
    if (localStorage.getItem("cookies") === null) {
        document.getElementById("cookie-popup").style.display = "block";
    }
});

function akceptujCookies() {
    localStorage.setItem("cookies", "akceptowane");
    document.getElementById("cookie-popup").style.display = "none";
}

function odrzucCookies() {
    localStorage.setItem("cookies", "odrzucone");
    document.getElementById("cookie-popup").style.display = "none";
}



function zapisz_wynik(wynik) {
    var rekord = Number(localStorage.getItem("highscore")) || 0;

    if (wynik > rekord) {
        localStorage.setItem("highscore", wynik);
    }

    var historia = JSON.parse(localStorage.getItem("historia")) || [];

    historia.unshift({
        wynik: wynik,
        data: new Date().toLocaleString("pl-PL")
    });

    historia = historia.slice(0, 10);
    localStorage.setItem("historia", JSON.stringify(historia));
    wyswietl_wyniki();
}


function wyswietl_wyniki() {
    var rekord = Number(localStorage.getItem("highscore")) || 0;

    document.getElementById("rekord").textContent = rekord + "/20";

    var historia = JSON.parse(localStorage.getItem("historia")) || [];
    var lista = document.getElementById("lista_wynikow");

    lista.innerHTML = "";

    for (var i = 0; i < historia.length; i++) {
        var element = document.createElement("li");

        element.textContent =
            historia[i].wynik + "/20 - " + historia[i].data;

        lista.appendChild(element);
    }
}