const body = document.querySelector("body");

let containers = 0;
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
    item.appendChild(div);
    divContainers += 1;
  }
});
