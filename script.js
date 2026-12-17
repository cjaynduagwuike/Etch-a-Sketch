const body = document.querySelector("body");
const container = document.querySelector(".container");

let containers = 0;
while (containers < 16) {
  let div = document.createElement("div");
  body.appendChild(div);
  container.appendChild(div);
  containers += 1;
}
