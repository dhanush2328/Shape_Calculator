// Utility to create a number input field
function makeInput(id, label) {
  const wrap = document.createElement("div");
  wrap.className = "field";
  const lab = document.createElement("label");
  lab.htmlFor = id;
  lab.textContent = label;
  const inp = document.createElement("input");
  inp.type = "number";
  inp.id = id;
  inp.min = "0";
  inp.step = "any";
  wrap.appendChild(lab);
  wrap.appendChild(inp);
  return wrap;
}

const shapeEl = document.getElementById("shape");
const inputsForm = document.getElementById("inputs");
const resultsCard = document.getElementById("results");
const volumeEl = document.getElementById("volume");
const surfaceEl = document.getElementById("surface");

const btnCalc = document.getElementById("calculate");
const btnReset = document.getElementById("reset");

// Shape formulas
const SHAPES = {
  cube: {
    inputs: [["side", "Side (a)"]],
    volume: ({ side }) => side ** 3,
    surface: ({ side }) => 6 * side ** 2,
  },
  cuboid: {
    inputs: [
      ["length", "Length (l)"],
      ["width", "Width (w)"],
      ["height", "Height (h)"],
    ],
    volume: ({ length, width, height }) => length * width * height,
    surface: ({ length, width, height }) =>
      2 * (length * width + width * height + length * height),
  },
  sphere: {
    inputs: [["radius", "Radius (r)"]],
    volume: ({ radius }) => (4 / 3) * Math.PI * radius ** 3,
    surface: ({ radius }) => 4 * Math.PI * radius ** 2,
  },
  cylinder: {
    inputs: [
      ["radius", "Radius (r)"],
      ["height", "Height (h)"],
    ],
    volume: ({ radius, height }) => Math.PI * radius ** 2 * height,
    surface: ({ radius, height }) => 2 * Math.PI * radius * (radius + height),
  },
  cone: {
    inputs: [
      ["radius", "Radius (r)"],
      ["height", "Height (h)"],
    ],
    volume: ({ radius, height }) => (1 / 3) * Math.PI * radius ** 2 * height,
    surface: ({ radius, height }) => {
      const slant = Math.sqrt(radius ** 2 + height ** 2);
      return Math.PI * radius * (radius + slant);
    },
  },
  pyramid: {
    inputs: [
      ["base", "Base side (a)"],
      ["height", "Height (h)"],
    ],
    volume: ({ base, height }) => (1 / 3) * base ** 2 * height,
    surface: ({ base, height }) => {
      const slant = Math.sqrt((base / 2) ** 2 + height ** 2);
      return base ** 2 + 2 * base * slant;
    },
  },
};

// Render inputs for chosen shape
function renderInputs() {
  inputsForm.innerHTML = "";
  const shape = SHAPES[shapeEl.value];
  shape.inputs.forEach(([id, label]) =>
    inputsForm.appendChild(makeInput(id, label))
  );
  resultsCard.classList.add("hidden");
}
renderInputs();
shapeEl.addEventListener("change", renderInputs);

// Calculate
btnCalc.addEventListener("click", (e) => {
  e.preventDefault();
  const shape = SHAPES[shapeEl.value];
  const values = {};
  let valid = true;

  shape.inputs.forEach(([id]) => {
    const val = Number(document.getElementById(id).value);
    if (!val || val <= 0) valid = false;
    values[id] = val;
  });

  if (!valid) {
    alert("Please enter valid positive numbers!");
    return;
  }

  const volume = shape.volume(values);
  const surface = shape.surface(values);

  volumeEl.textContent = volume.toFixed(3);
  surfaceEl.textContent = surface.toFixed(3);

  resultsCard.classList.remove("hidden");
});

// Reset
btnReset.addEventListener("click", (e) => {
  e.preventDefault();
  inputsForm.reset?.();
  inputsForm.querySelectorAll("input").forEach((inp) => (inp.value = ""));
  resultsCard.classList.add("hidden");
});
