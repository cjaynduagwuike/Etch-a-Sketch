const gridContainer = document.querySelector(".grid-container");

function createDivs(num = 16) {
  let numContainerDivs = num;
  gridContainer.replaceChildren();

  while (numContainerDivs > 0) {
    let div = document.createElement("div");
    div.classList.add("container");
    gridContainer.appendChild(div);
    numContainerDivs -= 1;
  }

  const container = document.querySelectorAll(".container");
  container.forEach((item) => {
    let numChildDivs = num;

    while (numChildDivs > 0) {
      let div = document.createElement("div");
      div.classList.add("childDiv");
      item.appendChild(div);
      numChildDivs -= 1;
    }
  });
}

createDivs();

const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let isValid = true;

  while (isValid) {
    let btnPrompt = parseInt(
      prompt(
        "How many boxes do you wnat on the grid? (Must be less than 100!!): ",
      ),
    );
    if (btnPrompt >= 100 || btnPrompt === NaN || btnPrompt < 0) {
      continue;
    } else {
      isValid = false;
      createDivs(btnPrompt);
    }
  }
});

function randomNumber(max = 255, min = 0) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
gridContainer.addEventListener("mouseover", (event) => {
  const targetElement = event.target.closest(".childDiv");
  if (!targetElement) {
    return;
  }
  targetElement.style.backgroundColor = `rgb(${randomNumber()}, ${randomNumber()}, ${randomNumber()})`;
});

gridContainer.addEventListener("mouseout", (event) => {
  const targetElement = event.target.closest(".childDiv");
  if (!targetElement) {
    return;
  }
  setTimeout(() => {
    targetElement.style.backgroundColor = "#e7dfdf";
  }, 500);
});
