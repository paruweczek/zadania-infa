function formularz(){
    console.log("zaladowane");
    var regulamin = document.getElementById("regulamin").checked;
    var imie = document.getElementById("fname").value;
    var nazwisko = document.getElementById("lname").value;
    var tresc = document.getElementById("long").value;
    var label = document.getElementById("label1");
    var wynik = document.getElementById("wynik");
    console.log("imie:" + imie);
    console.log("nazwisko:" + nazwisko);
    console.log("tresc:" + tresc);
    console.log("regulamin:" + regulamin);

    if(regulamin == false){
        label.setAttribute("style", "color:red;"); 
    }else {
        imie = imie.toUpperCase();
        nazwisko = nazwisko.toUpperCase();
        wynik.innerHTML = (imie + " " + nazwisko + " Treść Twojej sprawy: " + tresc);
    }

}