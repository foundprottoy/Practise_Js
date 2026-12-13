let btn = document.querySelector("button");
btn.addEventListener("click", function () {
  let hone = document.querySelector("h1");
  let randomColor = getRandomColor();
  hone.innerText = randomColor;
  console.log("Color Code Ganerated");
  let div = document.querySelector("div");
  div.style.backgroundColor = randomColor;
});

function getRandomColor() {
  let red = Math.floor(Math.random() * 255);
  let green = Math.floor(Math.random() * 255);
  let blue = Math.floor(Math.random() * 255);

  let Color = `rgb(${red},${green},${blue})`;
  return Color;
}
