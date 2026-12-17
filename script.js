const body = document.querySelector("body");

let divs = 16;

function createDivsInBody(num) {
  while (num > 0) {
    let div = document.createElement("div");
    div.classList.add("container");
    body.appendChild(div);
    num -= 1;
  }
}

function createDivsInContainer(num) {
  container.forEach((item) => {
    while (num > 0) {
      let div = document.createElement("div");
      div.classList.add("childDiv");
      item.appendChild(div);
      num -= 1;
    }
  });
}

const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let isValid = true;

  while (isValid) {
    let btnPrompt = parseInt(
      prompt(
        "How many boxes do you wnat on the grid? (Must be less than 100!!): ",
      ),
    );
    if (btnPrompt >= 100) {
      continue;
    } else {
      isValid = false;
      createDivsInBody(btnPrompt);
      createDivsInContainer(btnPrompt);
    }
  }
});
const container = document.querySelectorAll(".container");
createDivsInBody(16);
createDivsInContainer(16);

body.addEventListener("mouseover", (event) => {
  const targetElement = event.target.closest(".childDiv");
  if (!targetElement) {
    return;
  }
  targetElement.style.backgroundColor = "red";
});

body.addEventListener("mouseout", (event) => {
  const targetElement = event.target.closest(".childDiv");
  if (!targetElement) {
    return;
  }
  setTimeout(() => {
    targetElement.style.backgroundColor = "#e7dfdf";
  }, 500);
});
