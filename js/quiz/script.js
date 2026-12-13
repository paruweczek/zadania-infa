var witam, quiz, label_a, label_b, label_c, label_d;
var nr_pytania, tresc, bback, bnext, bcheck;
var div_check, wynik = 0;
var wybrane_odpowiedzi = [];
var nr_pytania = 0;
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
var odpowiedzi_zdjecia = [
    [false, false, false, false],
    [true, true, true, true],
    [false, false, false, false]
];
var poprawne = [
    3, 2, 4, 2, 2,
    3, 2, 4, 2, 3,
    3, 2, 2, 2, 4,
    2, 3, 2, 2, 3
];

var zdjecia = [
    null,
    "img/2.jpg",
    "img/3.jpg",
    "img/4.jpg",
    "img/5.jpg",
    "img/6.jpg",
    "img/7.jpg",
    "img/8.jpg",
    "img/9.jpg",
    "img/10.jpg",
    "img/11.jpg",
    "img/12.jpg",
    "img/13.jpg",
    "img/14.jpg",
    "img/15.jpg",
    "img/16.jpg",
    "img/17.jpg",
    "img/18.jpg",
    "img/19.jpg",
    "img/20.jpg"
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

    if(nr_pytania == 0) bback.disabled = true;
    else bback.disabled = false;

    if(nr_pytania == 19) bnext.disabled = true;
    else bnext.disabled = false;

    if(nr_pytania == 19) bcheck.disabled = false;
    else bcheck.disabled = true;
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
    document.getElementById("check").disabled = true;
    document.getElementById("div_check").style.display = "block";
}