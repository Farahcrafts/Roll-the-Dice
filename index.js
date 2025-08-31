const button = document.getElementById("mybutton");
const label = document.getElementById("mylabel");
let randomnumber;

mybutton.onclick = function () {
  randomnumber = Math.floor(Math.random() * 6 + 1);
  label.textContent = randomnumber;
};
