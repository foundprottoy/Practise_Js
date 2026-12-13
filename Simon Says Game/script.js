let gameSeq = [];
let userSeq = [];
let randomcolor = ["red", "green", "blue", "parple"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game started");
    started = true;
    levelup();
  }
});

function gamebtn(divBtn) {
  divBtn.classList.add("flashbtn");
  setTimeout(function () {
    divBtn.classList.remove("flashbtn");
  }, 500);
}

function userflashbtn(divBtn) {
  divBtn.classList.add("greendivBtn");
  setTimeout(function () {
    divBtn.classList.remove("greendivBtn");
  }, 500);
}

function levelup() {
  level++;
  h2.innerText = `Level ${level}`;
  let randombtn = Math.floor(Math.random() * 4);
  let pickbtn = randomcolor[randombtn];
  let ranbtn = document.querySelector(`.${pickbtn}`);
  gamebtn(ranbtn);
  // console.log(randombtn);
  // console.log(pickbtn);
  gameSeq.push(pickbtn);
  console.log(gameSeq);
  userSeq = [];
}

function cheakAns(idx) {
  if (gameSeq[idx] === userSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h2.innerHTML = `Game Over!<b> Your score is ${level} </b> <br> Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 250);
    restart();
  }
}

function btnclick() {
  console.log("btn clicked");
  let btn = this;
  userflashbtn(btn);
  let usercolor = btn.getAttribute("id");
  userSeq.push(usercolor);
  // console.log(userSeq);
  cheakAns(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".divBtn");
for (btn of allbtns) {
  btn.addEventListener("click", btnclick);
}

function restart() {
  started = false;
  level = 0;
  gameSeq = [];
  userSeq = [];
}
