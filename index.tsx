import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log("Starte den Bums..."); // testen ob js überhaupt lädt

// hier such ich das div im html
const wurzel_ding = document.getElementById('root');

if (!wurzel_ding) {
  console.error("ALTER wo ist das div hin??"); // panik
  console.error("Hab ich index.html gelöscht oder was");
  throw new Error("Hilfe hab das root ding nicht gefunden");
} else {
  console.log("Root gefunden, puh glück gehabt");
}

console.log("Versuche React zu rendern...");

// hier start ich react
try {
  const das_ganze_ding = ReactDOM.createRoot(wurzel_ding);
  das_ganze_ding.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("Sieht so aus als würde es laufen lol");
} catch (kack_fehler) {
  console.error("Och nöööö irgendwas ist kaputt:", kack_fehler);
  console.log("vielleicht npm install vergessen?");
}