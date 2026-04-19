import "./css/style.css";

import app from "./js/app";

console.log(app(new Map()));
console.log(app(new Set()));
console.log(app(null));
console.log(app(10));
console.log(app("Netology"));

const outputDiv = document.createElement("div");
outputDiv.innerHTML = `
  <h2>Результаты canIterate:</h2>
  <pre>
    new Map(): ${app(new Map())}
    new Set(): ${app(new Set())}
    null: ${app(null)}
    10: ${app(10)}
    "Netology": ${app("Netology")}
  </pre>
`;
document.body.appendChild(outputDiv);
