window.onload = function () {
    console.log("Strona załadowana!");

    for (let i = 1; i <= 9; i++) {
    const img = document.getElementById(`img${i}`);

    img.addEventListener("mouseover", () => {
        img.src = `img/img${i}.jpg`;
    });

    img.addEventListener("mouseout", () => {
        img.src = `img/img${i}b.jpg`;
    });
}
};