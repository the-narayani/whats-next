// script.js
console.log("JavaScript is connected!");

// Example: Show alert when Start Learning button clicked
document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.querySelector('.start');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      alert("Let's start learning German!");
    });
  }
});
