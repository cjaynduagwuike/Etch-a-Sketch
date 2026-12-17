const body = document.querySelector("body");

let divs = 0;

while (divs < 15) {
  let div = document.createElement("div");
  div.classList.add("container");
  body.appendChild(div);
  divs += 1;
}

const container = document.querySelectorAll(".container");

container.forEach((item) => {
  let divContainers = 0;
  while (divContainers < 16) {
    let div = document.createElement("div");
    div.classList.add("childDiv");
    item.appendChild(div);
    divContainers += 1;
  }
});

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
