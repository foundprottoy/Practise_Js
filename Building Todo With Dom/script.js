let int = document.querySelector("input");
let but = document.querySelector("button");
let ul = document.querySelector("ul");

but.addEventListener("click", function () {
  let iterm = document.createElement("li");
  iterm.innerText = int.value;
  ul.appendChild(iterm);
  int.value = "";
  let delbtn = document.createElement("button");
  delbtn.innerText = "Delete";
  delbtn.classList.add("delete");
  iterm.appendChild(delbtn);
});

ul.addEventListener("click", function (event) {
  if (event.target.nodeName == "BUTTON") {
    let delpar = event.target.parentElement;
    delpar.remove();
  }
});

// let delbtns = document.querySelectorAll(".delete");
// for (delbtn of delbtns) {
//   delbtn.addEventListener("click", function () {
//     console.log("delete the btn");
//     let delpar = this.parentElement;
//     console.log(delpar);
//     delpar.remove();
//   });
// }
