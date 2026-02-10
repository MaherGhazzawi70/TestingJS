const btnPlus = document.getElementById("plus");
const btnMinus = document.getElementById("minus");
const number = document.getElementById("number");
let numberValue = parseInt(number.textContent);
function add(){
   numberValue++;
   number.textContent = numberValue;
}
function minus(){
  numberValue--;
  number.textContent =  numberValue;
}

btnPlus.addEventListener("click",() =>{
  add();
 
})
btnMinus.addEventListener("click",() =>{
    minus();
})
function randomColor(){
    let r = Math.floor(Math.random() * 256);
    let g =  Math.floor(Math.random() * 256);
    let b =  Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}
function ColorGenerator(){
    const box = document.createElement("div");
    box.className = "box";
    box.style.background = randomColor();
    document.body.appendChild(box);
    return box;
}
const box = ColorGenerator();
box.addEventListener("click",() =>{
    box.style.background = randomColor();
})




