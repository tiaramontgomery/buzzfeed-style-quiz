let buttons = document.querySelectorAll("button");
let questions = document.querySelectorAll(".question");
let total = questions.length;
let result = document.querySelector(".result");
let answered = 0;
let genres = {
  mystery: 0,
  drama: 0,
  action: 0,
  thriller: 0,
  realityTv: 0,
  heartfelt: 0,
  fantasy: 0
};
let rec = {
  mystery: "Manifest",
  drama: "In the Dark",
  action: "Queen of the South",
  thriller: "You",
  realityTv: "Selling Sunset",
  heartfelt: "From Scratch",
  fantasy: "Umbrella Academy"
};

function addScore() {
  answered++;
  let button = this;
  let genreString = button.dataset.genre;
  let genreList = genreString.split(",");
  let question = button.closest(".question");
  console.log(question);
  disableButtons(question);

  for (let genre of genreList) {
    console.log(++genres[genre]);
  }
  if (answered === total) {
    getResult();
  }
}

function getHighestValue(obj) {
  let max = -Infinity;
  let maxProps = [];
  for (let prop in obj) {
    if (obj[prop] > max) {
      max = obj[prop];
      maxProps = [prop];
    } else if (obj[prop] === max) {
      maxProps.push(prop);
    }
  }
  return maxProps[Math.floor(Math.random() * maxProps.length)];
}

function disableButtons(question) {
  let buttons = question.querySelectorAll("button");
  console.log(buttons);

  for (let button of buttons) {
    button.disabled = true;
  }
}

function getResult() {
  let rec = getHighestValue(genres);

  if (genres.hasOwnProperty(rec)) {
    if (rec === "mystery") {
      let text = `You should watch Behind her Eyes!`;
      result.textContent = text;
      const section = document.getElementById("behindhereyes");
      section.removeAttribute("hidden");
    }
    if (rec === "drama") {
      let text = `You should watch In The Dark!`;
      result.textContent = text;
      const section = document.getElementById("inthedark");
      section.removeAttribute("hidden");
    }
    if (rec === "thriller") {
      let text = `You should watch You!`;
      result.textContent = text;
      const section = document.getElementById("you");
      section.removeAttribute("hidden");
    }
    if (rec === "heartfelt") {
      let text = `You should watch From Scratch!`;
      result.textContent = text;
      const section = document.getElementById("fromscratch");
      section.removeAttribute("hidden");
    }
    if (rec === "action") {
      let text = `You should watch Queen of the South!`;
      result.textContent = text;
      const section = document.getElementById("queenofthesouth");
      section.removeAttribute("hidden");
    }
    if (rec === "fantasy") {
      let text = `You should watch The Umbrella Academy!`;
      result.textContent = text;
      const section = document.getElementById("theumbrellaacademy");
      section.removeAttribute("hidden");
    }
    if (rec === "realityTv") {
      let text = `You should watch Selling Sunset!`;
      result.textContent = text;
      const section = document.getElementById("sellingsunset");
      section.removeAttribute("hidden");
    }
    console.log(rec);
  }
}

for (let button of buttons) {
  button.onclick = addScore;
}
