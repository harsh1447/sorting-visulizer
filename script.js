let bars = [];

function generateNewArray(size = 20) {
  const container = document.getElementById("bars-container");
  container.innerHTML = ""; // clear old bars
  bars = [];

  for (let i = 0; i < size; i++) {
    const value = Math.floor(Math.random() * 100) + 10;
    bars.push(value);

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value * 3}px`; // scale bar height
    container.appendChild(bar);
  }

  console.log("Array generated:", bars);
}

// Bubble Sort visualization
async function bubbleSort() {
  const container = document.getElementById("bars-container");
  const barElements = container.getElementsByClassName("bar");

  for (let i = 0; i < bars.length - 1; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      barElements[j].style.backgroundColor = "#ff5733";
      barElements[j + 1].style.backgroundColor = "#ff5733";

      if (bars[j] > bars[j + 1]) {
        await swap(barElements, j, j + 1);
        [bars[j], bars[j + 1]] = [bars[j + 1], bars[j]];
      }

      barElements[j].style.backgroundColor = "#4caf50";
      barElements[j + 1].style.backgroundColor = "#4caf50";
    }
  }
  console.log("Sorted array:", bars);
}

function swap(barElements, i, j) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let tempHeight = barElements[i].style.height;
      barElements[i].style.height = barElements[j].style.height;
      barElements[j].style.height = tempHeight;
      resolve();
    }, 100); // delay to visualize swapping
  });
}
