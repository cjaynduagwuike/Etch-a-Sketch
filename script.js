const container = document.querySelector(".container");

let containers = 0;
while (containers < 256) {
  let div = document.createElement("div");
  container.appendChild(div);
  containers += 1;
}
