let pera= document.createElement("p");
pera.innerText= "Hey Im prottoy ";
document.querySelector("body").append(pera);
pera.classList.add("red");

let hThree = document.createElement("h3");
hThree.innerText="Hey Its Blue";
document.querySelector("body").append(hThree);
hThree.classList.add("blueforH3");


let div = document.createElement("div");
let hOne = document.createElement("h1");
let p = document.createElement("p");
hOne.innerText="Im in Dev";
p.innerText = "me too";
div.append(hOne);
div.append(p);
div.classList.add("box");
document.querySelector("body").append(div);