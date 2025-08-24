const icons = ["🍎","🍌","🍇","🍒","🍓","🍍","🥝","🍉"];
let gameBoard = document.getElementById("game-board");

function startGame() {
  gameBoard.innerHTML = "";
  let cards = [...icons, ...icons];
  cards.sort(() => 0.5 - Math.random());
  cards.forEach(icon => {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.icon = icon;
    card.innerHTML = "?";
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

let flipped = [];
function flipCard() {
  if (flipped.length < 2 && this.innerHTML === "?") {
    this.innerHTML = this.dataset.icon;
    flipped.push(this);
  }
  if (flipped.length === 2) {
    setTimeout(checkMatch, 1000);
  }
}

function checkMatch() {
  if (flipped[0].dataset.icon === flipped[1].dataset.icon) {
    flipped[0].style.backgroundColor = "#888";
    flipped[1].style.backgroundColor = "#888";
  } else {
    flipped[0].innerHTML = "?";
    flipped[1].innerHTML = "?";
  }
  flipped = [];
}