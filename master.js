document.querySelector(".control-buttons span").onclick = function () {
  let name = prompt("Enter Your Name :");
  if (name == null || name == "") {
    document.querySelector(".info-container .name span").innerHTML = "Unknown";
  } else {
    document.querySelector(".info-container .name span").innerHTML = name;
  }
  document.querySelector(".control-buttons span").parentElement.remove();
};

let duration = 1000;

let blocksContainer = document.querySelector(".memory-game-blocks");
let blocks = Array.from(blocksContainer.children);
// console.log(blocks);
let orderRange = [...Array(blocks.length).keys()];

function flib(select) {
  select.classList.add("is-flipped");
  let allFlibed = blocks.filter((flibed) => {
    return flibed.classList.contains("is-flipped");
  });
  if (allFlibed.length === 2) {
    stopClicking();
    checkMatch(allFlibed[0], allFlibed[1]);
  }
}
function stopClicking() {
  blocksContainer.classList.add("no-clicking");
  setTimeout(() => {
    blocksContainer.classList.remove("no-clicking");
  }, duration);
}
function checkMatch(firstBlock, secondBlock) {
  let tries = document.querySelector(".tries span");
  if (firstBlock.dataset.tec !== secondBlock.dataset.tec) {
    tries.innerHTML = parseInt(tries.innerHTML) + 1;
  }
  if (firstBlock.dataset.tec === secondBlock.dataset.tec) {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");
    firstBlock.classList.add("has-match");
    secondBlock.classList.add("has-match");
  } else {
    setTimeout(() => {
      firstBlock.classList.remove("is-flipped");
      secondBlock.classList.remove("is-flipped");
    }, duration);
  }
}

blocks.forEach((b, i) => {
  b.style.order = orderRange[i];
  b.onclick = () => {
    flib(b);
  };
  shuffle(orderRange);
});

function shuffle(array) {
  let current = array.length,
    temp,
    random;
  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;
    temp = array[current];
    array[random] = temp;
    array[current] = array[random];
  }
}
