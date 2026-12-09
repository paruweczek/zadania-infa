var witam, quiz, label_a, label_b, label_c, label_d;
var nr_pytania, tresc, bback, bnext, bcheck;
var div_check, wynik = 0;
var wybrane_odpowiedzi = [];
var pytania = [
        "Jaka jest stolica Australii?",
        "Ile wynosi pierwiastek kwadratowy z 144?",
        "Która planeta jest największa w Układzie Słonecznym?",
        "Kto napisał Pana Tadeusza?",
        "Jaki jest symbol chemiczny złota?",
        "W którym roku Polska przystąpiła do Unii Europejskiej?",
        "Ile boków ma sześciokąt?",
        "Który ocean jest największy?",
        "Jak nazywa się proces, w którym rośliny wytwarzają tlen?",
        "Ile wynosi 15% z 200?",
        "Który kraj ma kształt buta?",
        "Jaki gaz dominuje w atmosferze Ziemi?",
        "Kto był pierwszym człowiekiem na Księżycu?",
        "Ile wynosi suma kątów w trójkącie?",
        "Jaka jest najdłuższa rzeka w Polsce?",
        "Który pierwiastek ma symbol O?",
        "W jakim mieście znajduje się wieża Eiffla?",
        "Ile minut ma jedna doba?",
        "Jaki jest najtwardszy naturalny minerał?",
        "Który kontynent jest najmniejszy?"
    ];
var odpowiedzi = [
        ["Sydney", "Melbourne", "Canberra", "Perth"],
        ["10", "12", "14", "16"],
        ["Saturn", "Ziemia", "Neptun", "Jowisz"],
        ["Juliusz Słowacki", "Adam Mickiewicz", "Henryk Sienkiewicz", "Bolesław Prus"],
        ["Ag", "Au", "Fe", "Cu"],
        ["2000", "2002", "2004", "2006"],
        ["5", "6", "7", "8"],
        ["Atlantycki", "Indyjski", "Arktyczny", "Spokojny"],
        ["Fermentacja", "Fotosynteza", "Oddychanie", "Parowanie"],
        ["20", "25", "30", "35"],
        ["Hiszpania", "Grecja", "Włochy", "Portugalia"],
        ["Tlen", "Azot", "Dwutlenek węgla", "Wodór"],
        ["Jurij Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"],
        ["90°", "180°", "270°", "360°"],
        ["Odra", "Warta", "Bug", "Wisła"],
        ["Złoto", "Tlen", "Ołów", "Osm"],
        ["Londyn", "Rzym", "Paryż", "Berlin"],
        ["1240", "1440", "1640", "1200"],
        ["Kwarc", "Diament", "Granit", "Szafir"],
        ["Europa", "Antarktyda", "Australia", "Ameryka Południowa"]
    ];
var poprawne = [
        2, 1, 3, 1, 1,
        2, 1, 3, 1, 2,
        2, 1, 1, 1, 3,
        1, 2, 1, 1, 2
    ];

window.onload = function(){
    witam = document.getElementById("witam");
    quiz = document.getElementById("quiz");
    tresc = document.getElementById("tresc");
    label_a = document.getElementById("label_a");
    label_b = document.getElementById("label_b");
    label_c = document.getElementById("label_c");
    label_d = document.getElementById("label_d");
    bback = document.getElementById("back");
    bnext = document.getElementById("next");
    bcheck = document.getElementById("check");
    div_check = document.getElementById("div_check");
    nr_pytania = 0;
    
}


function zapisz_odpowiedz() {
    if (document.getElementById("odp-a").checked) wybrane_odpowiedzi[nr_pytania] = 1;
    else if (document.getElementById("odp-b").checked) wybrane_odpowiedzi[nr_pytania] = 2;
    else if (document.getElementById("odp-c").checked) wybrane_odpowiedzi[nr_pytania] = 3;
    else if (document.getElementById("odp-d").checked) wybrane_odpowiedzi[nr_pytania] = 4;
    else wybrane_odpowiedzi[nr_pytania] = 0;
}

function wyswietl_pytanie() {
    tresc.innerHTML = pytania[nr_pytania];
    label_a.innerHTML = odpowiedzi[nr_pytania][0];
    label_b.innerHTML = odpowiedzi[nr_pytania][1];
    label_c.innerHTML = odpowiedzi[nr_pytania][2];
    label_d.innerHTML = odpowiedzi[nr_pytania][3];

    if (wybrane_odpowiedzi[nr_pytania] == 0) document.getElementById("odp-a").checked = true;
     else document.getElementById("odp-a").checked = false;
    if (wybrane_odpowiedzi[nr_pytania] == 1) document.getElementById("odp-b").checked = true;
     else document.getElementById("odp-b").checked = false;
    if (wybrane_odpowiedzi[nr_pytania] == 2) document.getElementById("odp-c").checked = true; 
     else document.getElementById("odp-c").checked = false;
    if (wybrane_odpowiedzi[nr_pytania] == 3) document.getElementById("odp-d").checked = true;
     else document.getElementById("odp-d").checked = false;
    
    if(nr_pytania == 0) bback.disabled = true; else bback.disabled= false;
    if(nr_pytania == 19) bnext.disabled = true;else bnext.disabled= false;
    if(nr_pytania == 19) bcheck.disabled = false;else bcheck.disabled= true;
}

function start() {
    witam.style.display = "none";
    quiz.style.display = "block"
    nr_pytania = 0;
    wyswietl_pytanie();
}

function pyt_next() {
    zapisz_odpowiedz();
    if (nr_pytania < 19) {
        nr_pytania++;+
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
    console.log("Wynik: " + wynik);
    var rezultat = document.getElementById("jak_mam_to_nazwac_jezu_chyste");
    rezultat.innerHTML = "Gratulacje, twój wynik to: " + wynik + "/20";
    bcheck.disabled = true;
    div_check.style.display = "block";
}