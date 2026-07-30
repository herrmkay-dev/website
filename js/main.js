// Platzhalter-Logik. Feinschliff/Interaktionen kommen nach Claude-Design-Durchgang.

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
