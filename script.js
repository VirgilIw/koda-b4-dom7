const satu = document.querySelector(".first");
const dua = document.querySelector(".second");
const tiga = document.querySelector(".third");

let click = 1;
satu.addEventListener("click", () => {
  if (click === 1) {
    satu.textContent = "A";
    satu.style.backgroundColor = "lightslategrey";

    dua.textContent = "V";
    dua.style.backgroundColor = "pink";
    tiga.textContent = "I";
    tiga.style.backgroundColor = "lightgreen";
  } else if (click === 2) {
    satu.textContent = "I";
    satu.style.backgroundColor = "lightgreen";
    dua.style.backgroundColor = "lightslategrey";
    dua.textContent = "A";
    tiga.textContent = "V";
    tiga.style.backgroundColor = "pink";
  } else {
    satu.textContent = "V";
    dua.textContent = "I";
    tiga.textContent = "A";
    satu.style.backgroundColor = "pink";
    dua.style.backgroundColor = "lightgreen";
    tiga.style.backgroundColor = "lightslategrey";
    click = 0;
  }
  click++;
});
